import TeamMember from '../TeamMember';
import maleEngineerImage from "@assets/generated_images/Professional_male_engineer_headshot_32f2234d.png";

export default function TeamMemberExample() {
  return (
    <TeamMember
      name="Raj Prajapati"
      role="Founder & Lead Developer"
      image={maleEngineerImage}
      bio="Full-stack developer with 8+ years of experience in building scalable web applications and leading development teams."
      skills={["React", "Node.js", "AWS", "Python", "TypeScript"]}
    />
  );
}