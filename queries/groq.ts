/**
 * GROQ Queries for Blog CMS
 * These queries are used by the frontend to fetch blog content
 */

/**
 * Get all posts with pagination
 * @param start - Start index for pagination (default: 0)
 * @param limit - Number of posts to return (default: 10)
 */
export const allPostsQuery = (start = 0, limit = 10) => `
  *[_type == "post"] | order(publishedAt desc) [${start}...${start + limit}] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    coverImage {
      asset-> {
        _id,
        url,
        metadata {
          dimensions
        }
      }
    },
    author-> {
      _id,
      name,
      "slug": slug.current,
      avatar {
        asset-> {
          _id,
          url
        }
      },
      bio
    },
    categories[]-> {
      _id,
      title,
      "slug": slug.current,
      description
    },
    publishedAt,
    updatedAt,
    readTime,
    content,
    seo {
      metaTitle,
      metaDescription,
      ogImage {
        asset-> {
          _id,
          url
        }
      },
      keywords
    }
  }
`

/**
 * Get total count of all posts
 */
export const allPostsCountQuery = `
  count(*[_type == "post"])
`

/**
 * Get single post by slug
 * @param slug - The post slug
 */
export const postBySlugQuery = (slug: string) => `
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    coverImage {
      asset-> {
        _id,
        url,
        metadata {
          dimensions
        }
      }
    },
    author-> {
      _id,
      name,
      "slug": slug.current,
      avatar {
        asset-> {
          _id,
          url
        }
      },
      bio
    },
    categories[]-> {
      _id,
      title,
      "slug": slug.current,
      description
    },
    publishedAt,
    updatedAt,
    readTime,
    content,
    seo {
      metaTitle,
      metaDescription,
      ogImage {
        asset-> {
          _id,
          url
        }
      },
      keywords
    }
  }
`

/**
 * Get latest posts
 * @param limit - Number of posts to return (default: 5)
 */
export const latestPostsQuery = (limit = 5) => `
  *[_type == "post"] | order(publishedAt desc) [0...${limit}] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    coverImage {
      asset-> {
        _id,
        url,
        metadata {
          dimensions
        }
      }
    },
    author-> {
      _id,
      name,
      "slug": slug.current,
      avatar {
        asset-> {
          _id,
          url
        }
      }
    },
    categories[]-> {
      _id,
      title,
      "slug": slug.current
    },
    publishedAt,
    readTime
  }
`

/**
 * Get posts by category
 * @param categorySlug - The category slug
 */
export const postsByCategoryQuery = (categorySlug: string) => `
  *[_type == "post" && references(*[_type == "category" && slug.current == $categorySlug]._id)] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    coverImage {
      asset-> {
        _id,
        url,
        metadata {
          dimensions
        }
      }
    },
    author-> {
      _id,
      name,
      "slug": slug.current,
      avatar {
        asset-> {
          _id,
          url
        }
      }
    },
    publishedAt,
    readTime
  }
`

/**
 * Get all post slugs (for static site generation)
 */
export const allPostSlugsQuery = `
  *[_type == "post"] {
    "slug": slug.current
  }
`

/**
 * Get all category slugs
 */
export const allCategorySlugsQuery = `
  *[_type == "category"] {
    "slug": slug.current
  }
`

/**
 * Get all author slugs
 */
export const allAuthorSlugsQuery = `
  *[_type == "author"] {
    "slug": slug.current
  }
`

/**
 * Get SEO fields for a post by slug
 * @param slug - The post slug
 */
export const seoFieldsQuery = (slug: string) => `
  *[_type == "post" && slug.current == $slug][0] {
    title,
    excerpt,
    coverImage {
      asset-> {
        url
      }
    },
    seo {
      metaTitle,
      metaDescription,
      ogImage {
        asset-> {
          url
        }
      },
      keywords
    }
  }
`

/**
 * Get posts by author
 * @param authorSlug - The author slug
 */
export const postsByAuthorQuery = (authorSlug: string) => `
  *[_type == "post" && references(*[_type == "author" && slug.current == $authorSlug]._id)] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    coverImage {
      asset-> {
        _id,
        url,
        metadata {
          dimensions
        }
      }
    },
    categories[]-> {
      _id,
      title,
      "slug": slug.current
    },
    publishedAt,
    readTime
  }
`

/**
 * Get all categories with post counts
 */
export const categoriesWithCountsQuery = `
  *[_type == "category"] {
    _id,
    title,
    "slug": slug.current,
    description,
    "postCount": count(*[_type == "post" && references(^._id)])
  } | order(postCount desc)
`

/**
 * Get all authors with post counts
 */
export const authorsWithCountsQuery = `
  *[_type == "author"] {
    _id,
    name,
    "slug": slug.current,
    avatar {
      asset-> {
        _id,
        url
      }
    },
    bio,
    "postCount": count(*[_type == "post" && references(^._id)])
  } | order(postCount desc)
`

