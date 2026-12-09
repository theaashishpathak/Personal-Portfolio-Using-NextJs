import { FrictionScene } from "@/components/experience/FrictionScene";
import { InvitationScene } from "@/components/experience/InvitationScene";
import { OpeningScene } from "@/components/experience/OpeningScene";
import { NewsPilotScene } from "@/components/projects/NewsPilotScene";

export default function UnfoldingOpeningPage() {
  return (
    <>
      <OpeningScene />
      <InvitationScene />
      <FrictionScene />
      <NewsPilotScene />
    </>
  );
}
