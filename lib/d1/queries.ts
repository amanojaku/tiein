import { getDb } from "./db";

export type Location = {
  id: number;
  location: string;
  created_at: string;
};

export const getLocations = async () => {
  const db = await getDb();
  const { results } = await db
    .prepare("SELECT id, location, created_at FROM locations ORDER BY id")
    .all<Location>();
  return results;
};

export type HomePost = {
  id: number;
  title: string;
  slug: string;
  image: string | null;
  state: number;
  date: string;
  author: { id: string; username: string };
};

type HomePostRow = Omit<HomePost, "author"> & {
  author_id: string;
  author_username: string;
};

export const getHomePosts = async (): Promise<HomePost[]> => {
  const db = await getDb();
  const { results } = await db
    .prepare(
      `SELECT p.id, p.title, p.slug, p.image, p.state, p.date,
              u.id AS author_id, u.username AS author_username
       FROM posts p
       JOIN users u ON u.id = p.author
       ORDER BY p.created_at DESC`
    )
    .all<HomePostRow>();

  return results.map(({ author_id, author_username, ...post }) => ({
    ...post,
    author: { id: author_id, username: author_username },
  }));
};

export type SinglePost = {
  id: number;
  title: string;
  slug: string;
  image: string | null;
  content: string | null;
  date: string;
  time: string;
  author: { id: string; username: string };
  state: { id: number; location: string };
};

type SinglePostRow = Omit<SinglePost, "author" | "state"> & {
  author_id: string;
  author_username: string;
  state_id: number;
  state_location: string;
};

export const getSinglePost = async (id: number): Promise<SinglePost | null> => {
  const db = await getDb();
  const row = await db
    .prepare(
      `SELECT p.id, p.title, p.slug, p.image, p.content, p.date, p.time,
              u.id AS author_id, u.username AS author_username,
              l.id AS state_id, l.location AS state_location
       FROM posts p
       JOIN users u ON u.id = p.author
       JOIN locations l ON l.id = p.state
       WHERE p.id = ?`
    )
    .bind(id)
    .first<SinglePostRow>();

  if (!row) return null;

  const { author_id, author_username, state_id, state_location, ...post } = row;
  return {
    ...post,
    author: { id: author_id, username: author_username },
    state: { id: state_id, location: state_location },
  };
};

export type Comment = {
  id: number;
  content: string;
  parent: number | null;
  author: { id: string; username: string };
};

type CommentRow = Omit<Comment, "author"> & {
  author_id: string;
  author_username: string;
};

export const getComments = async (postId: number): Promise<Comment[]> => {
  const db = await getDb();
  const { results } = await db
    .prepare(
      `SELECT c.id, c.content, c.parent,
              u.id AS author_id, u.username AS author_username
       FROM comments c
       JOIN users u ON u.id = c.author
       WHERE c.post = ?
       ORDER BY c.created_at`
    )
    .bind(postId)
    .all<CommentRow>();

  return results.map(({ author_id, author_username, ...comment }) => ({
    ...comment,
    author: { id: author_id, username: author_username },
  }));
};

export const checkUserTies = async (userId: string, postId: number): Promise<boolean> => {
  const db = await getDb()
  const row = await db
    .prepare("SELECT 1 FROM ties WHERE user_id = ? AND post = ? LIMIT 1")
    .bind(userId, postId)
    .first()

  return row !== null
}

export const checkUserLoops = async (userId: string, postId: number): Promise<boolean> => {
  const db = await getDb()
  const row = await db
    .prepare("SELECT 1 FROM loops WHERE user_id = ? AND post = ? LIMIT 1")
    .bind(userId, postId)
    .first()

  return row !== null
}

export const getUserLocation = async (userId: string): Promise<number | null> => {
  const db = await getDb()
  const row = await db
    .prepare("SELECT state FROM  users WHERE id = ?")
    .bind(userId)
    .first<{ state: number | null }>()

  return row?.state ?? null
}

export type PostToEdit = {
  id: number,
  title: string,
  slug: string,
  image: string | null,
  content: string | null,
  state: number,
  date: string,
  time: string,
  author: { id: string, username: string }
}

type PostToEditRow = Omit<PostToEdit, "author"> & {
  author_id: string,
  author_username: string

}

export const getSinglePostToEdit = async (id: number): Promise<PostToEdit | null> => {
  const db = await getDb()
  const row = await db
    .prepare(`SELECT p.id, p.title, p.slug, p.image, p.content, p.state, p.date, p.time, u.id AS author_id, u.username AS author_username
    FROM posts p
    JOIN users u ON u.id = p.author
    WHERE p.id = ?`)
    .bind(id)
    .first<PostToEditRow>()

  if (!row) return null

  const { author_id, author_username, ...post } = row

  return { ...post, author: { id: author_id, username: author_username } }
}

export const getUserName = async (userId: string): Promise<string> => {
  const db = await getDb()
  const row = await db
    .prepare("SELECT username FROM users WHERE id = ?")
    .bind(userId)
    .first<{ username: string }>()
  if (!row) throw new Error("Username not found")
  return row.username
}

export type UserPostType = {
  id: number,
  title: string,
  image: string | null,
  slug: string
}

export type PostLinkRow = {
   post: UserPostType
}

export const getUserPosts = async (userId: string): Promise<UserPostType[]> => {
  const db = await getDb()
  const { results } = await db
    .prepare(
      `SELECT id, title,   image, slug FROM posts WHERE author = ?
      ORDER BY created_at DESC`
    )
    .bind(userId)
    .all<UserPostType>()
  return results
}

export const getUserTies = async(userId: string): Promise<PostLinkRow[]> => {
  const db = await getDb()
  const { results } =await db
    .prepare(
      `SELECT p.id, p.title, p.image, p.slug
      FROM ties t
      JOIN posts p ON p.id = t.post
      WHERE t.user_id = ?
      ORDER BY t.created_at DESC`
    )
    .bind(userId)
    .all<UserPostType>()

    return results.map(post => ({post}))
}

export const getUserLoops = async(userId: string): Promise<PostLinkRow[]> => {
  const db = await getDb()
  const { results } = await db
    .prepare(
      `
      SELECT p.id, p.title, p.slug, p.image
      FROM loops l JOIN posts p ON p.id = l.post
      WHERE l.user_id = ?
      ORDER BY l.created_at DESC
      `
    ) 
    .bind(userId)
    .all<UserPostType>()

    return results.map(post => ({post}))
}