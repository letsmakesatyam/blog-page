import Posts from "./components/Posts"
import MyProfilePic from './components/MyProfilePic'
export const revalidate = 10;
export default function Home() {
  return (
    <div className="px-6 mx-auto">
      <MyProfilePic />
      <p className="mt-12 mb-12 text-3xl text-center dark:text-white">
        Hello and Welcome 👋&nbsp;
        <span className="whitespace-nowrap">
          I&apos;m <span className="font-bold">Satyam</span>.
        </span>
      </p>
      {/* @ts-expect-error Async Server Component */}
      <Posts />
    </div>
  )
}
