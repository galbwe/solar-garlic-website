import PageHeader from "@/components/ui/PageHeader";

interface MediaLayoutProps {
  title: string;
  player: React.ReactNode;
  list: React.ReactNode;
}

/**
 * A player with a list of things to play. The list sits below the player on
 * small screens and becomes a left sidebar at the xl breakpoint.
 */
export default function MediaLayout({ title, player, list }: MediaLayoutProps) {
  return (
    <section className="flex h-screen max-h-screen w-full flex-col items-center">
      <div className="relative flex h-screen max-h-screen w-full flex-col items-center justify-start gap-4 xl:gap-0 xl:pl-80">
        <PageHeader title={title} compact />
        {player}
        <div className="flex min-h-0 w-full flex-col xl:absolute xl:inset-y-0 xl:left-0 xl:w-80">
          {list}
        </div>
      </div>
    </section>
  );
}
