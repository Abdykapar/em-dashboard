import HomePage from "@/components/pages/HomePage";
import Auth from "@/utils/Auth";

export default function Home() {
  return (
    <Auth>
      <HomePage />
    </Auth>
  );
}
