import HomePosts from "@/components/Posts/home-posts";
import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import { getHomePosts, getLocations, getUserLocation } from "@/lib/supabase/queries";

export default async function Home() {
  const [userLocation, locations, { data: posts }] = await Promise.all([
    getCurrentUser().then(user => user ? getUserLocation(user.id) : null),
    getLocations(),
    getHomePosts()
  ])

  return (
    <div className="min-h-screen font-sans">
      <HomePosts posts={posts} states={locations} userLocation={userLocation} />
    </div>
  );
}