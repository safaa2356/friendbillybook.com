"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

interface Post {
  id: string;
  content: string;
  created_at: string;
  profiles?: {
    username: string;
  };
}

export default function Feed({ refreshTrigger }: { refreshTrigger?: number }) {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    async function fetchPosts() {
      const { data } = await supabase
        .from("posts")
        .select(
          `
          id,
          content,
          created_at,
          profiles (
            username
          )
        `
        )
        .order("created_at", { ascending: false });

      if (data) {
        setPosts(data);
      }
    }

    fetchPosts();
  }, [refreshTrigger]);

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <div key={post.id} className="p-4 bg-white rounded-lg shadow">
          <p className="text-sm font-semibold text-gray-900">
            {post.profiles?.username || "Anonymous"}
          </p>
          <p className="mt-1 text-base text-gray-800">{post.content}</p>
          <p className="mt-2 text-xs text-gray-400">
            {new Date(post.created_at).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}
