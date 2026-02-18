import { compileMDX } from "next-mdx-remote/rsc"
import Video from "@/app/components/Video"
import CustomImage from "@/app/components/CustomImages"
type Filetree = {
  tree: {
    path: string
  }[]
}

const GITHUB_OWNER = "letsmakesatyam"
const GITHUB_REPO = "blog-posts"
const GITHUB_BRANCH = "master" // your repo branch

export async function getPostByName(
  fileName: string
): Promise<BlogPost | undefined> {
  const res = await fetch(
    `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/${GITHUB_BRANCH}/${fileName}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
      next: { revalidate: 60 },
    }
  )

  if (!res.ok) {
    console.error("Failed to fetch post:", fileName, res.status)
    return undefined
  }

  const rawMDX = await res.text()
  if (!rawMDX || rawMDX === "404: Not Found") return undefined

  const { frontmatter, content } = await compileMDX<{
    title: string
    date: string
    tags: string[]
  }>({
    source: rawMDX,
    options: { parseFrontmatter: true },
    components: { Video, CustomImage },
    
  })

  const id = fileName.replace(/\.mdx$/, "")

  return {
    meta: {
      id,
      title: frontmatter.title,
      date: frontmatter.date,
      tags: frontmatter.tags,
    },
    content,
  }
}

export async function getPostsMeta(): Promise<Meta[] | undefined> {
  const res = await fetch(
    `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/git/trees/${GITHUB_BRANCH}?recursive=1`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
      next: { revalidate: 60 },
    }
  )

  if (!res.ok) {
    console.error("GitHub tree fetch failed:", res.status)
    return undefined
  }

  const repoFiletree: Filetree = await res.json()

  const mdxFiles = repoFiletree.tree
    .map((obj) => obj.path)
    .filter((path) => path.endsWith(".mdx"))

  const posts: Meta[] = []

  for (const file of mdxFiles) {
    const post = await getPostByName(file)
    if (post) posts.push(post.meta)
  }

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1))
}
