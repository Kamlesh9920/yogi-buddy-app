import treePose from "@/assets/poses/tree-pose.jpg";
import warrior1Pose from "@/assets/poses/warrior1-pose.jpg";
import warrior2Pose from "@/assets/poses/warrior2-pose.jpg";
import warrior3Pose from "@/assets/poses/warrior3-pose.jpg";
import chairPose from "@/assets/poses/chair-pose.jpg";
import cobraPose from "@/assets/poses/cobra-pose.jpg";
import catCowPose from "@/assets/poses/cat-cow-pose.jpg";
import butterflyPose from "@/assets/poses/butterfly-pose.jpg";
import seatedForwardBend from "@/assets/poses/seated-forward-bend.jpg";
import mountainPose from "@/assets/poses/mountain-pose.jpg";
import gentleTwist from "@/assets/poses/gentle-twist.jpg";
import childsPose from "@/assets/poses/childs-pose.jpg";
import bridgePose from "@/assets/poses/bridge-pose.jpg";
import trianglePose from "@/assets/poses/triangle-pose.jpg";
import downwardDog from "@/assets/poses/downward-dog.jpg";
import pigeonPose from "@/assets/poses/pigeon-pose.jpg";
import legsUpWall from "@/assets/poses/legs-up-wall.jpg";
import savasana from "@/assets/poses/savasana.jpg";
import forwardFold from "@/assets/poses/forward-fold.jpg";
import supineTwist from "@/assets/poses/supine-twist.jpg";

export type Category = "all" | "children" | "adult" | "senior";

export interface Pose {
  id: string;
  name: string;
  sanskrit?: string;
  category: Category;
  level: string;
  desc: string;
  benefits: string;
  image: string;
  steps?: string[];
}

export const categories = [
  { id: "all" as Category, label: "All Poses", icon: null },
  { id: "children" as Category, label: "Children", icon: "Baby" },
  { id: "adult" as Category, label: "Adults", icon: "User" },
  { id: "senior" as Category, label: "Seniors", icon: "Heart" },
];

export const poses: Pose[] = [
  {
    id: "tree-pose", name: "Tree Pose", sanskrit: "Vrksasana", category: "adult", level: "Beginner", image: treePose,
    desc: "A standing balance pose that improves focus, balance, and leg strength.",
    benefits: "Balance, Focus, Leg Strength",
    steps: ["Stand straight with feet together and arms at your sides", "Shift your weight onto your left foot", "Place your right foot on the inner left thigh (avoid the knee)", "Join your hands above your head in prayer position", "Fix your gaze on a steady point for balance", "Hold for 20 seconds, breathing steadily", "Slowly lower your foot and repeat on the other side"],
  },
  {
    id: "warrior-1", name: "Warrior I", sanskrit: "Virabhadrasana I", category: "adult", level: "Intermediate", image: warrior1Pose,
    desc: "Powerful standing pose that strengthens legs, opens chest, and builds stamina.",
    benefits: "Strength, Stamina, Focus",
    steps: ["Stand at the top of your mat", "Step your left foot back 3–4 feet", "Bend your right knee to 90 degrees over the ankle", "Turn your left foot out 45 degrees, pressing the heel down", "Raise both arms overhead, palms facing each other", "Square your hips to the front of the mat", "Hold for 30 seconds and switch sides"],
  },
  {
    id: "warrior-2", name: "Warrior II", sanskrit: "Virabhadrasana II", category: "adult", level: "Intermediate", image: warrior2Pose,
    desc: "A powerful standing pose that builds leg strength, endurance, and concentration.",
    benefits: "Leg Strength, Endurance, Focus",
    steps: ["Stand with feet wide apart (about 4 feet)", "Turn your right foot out 90 degrees and left foot slightly in", "Bend your right knee to 90 degrees", "Extend arms out to the sides at shoulder height", "Gaze over your right fingertips", "Hold for 30 seconds and switch sides"],
  },
  {
    id: "warrior-3", name: "Warrior III", sanskrit: "Virabhadrasana III", category: "adult", level: "Advanced", image: warrior3Pose,
    desc: "An advanced balancing pose that strengthens the entire back body and improves coordination.",
    benefits: "Balance, Core Strength, Focus",
    steps: ["Start in Warrior I with right foot forward", "Shift weight onto the right foot", "Lift the left leg behind you as you hinge forward", "Extend arms forward, body parallel to the ground", "Keep hips level and squared to the floor", "Hold for 15–20 seconds", "Return to standing and switch sides"],
  },
  {
    id: "chair-pose", name: "Chair Pose", sanskrit: "Utkatasana", category: "adult", level: "Intermediate", image: chairPose,
    desc: "Strengthens thighs, ankles, and core while stretching shoulders and chest.",
    benefits: "Core, Thighs, Balance",
    steps: ["Stand with feet together", "Bend your knees as if sitting in an invisible chair", "Keep your weight in your heels", "Raise your arms overhead alongside your ears", "Keep your chest lifted and spine long", "Hold for 20–30 seconds"],
  },
  {
    id: "cobra-pose", name: "Cobra Pose", sanskrit: "Bhujangasana", category: "adult", level: "Beginner", image: cobraPose,
    desc: "Strengthens spine, opens the chest, and improves posture.",
    benefits: "Back Strength, Chest Opening, Posture",
    steps: ["Lie face down with legs extended and tops of feet on the floor", "Place hands under your shoulders, elbows close to body", "Press into your hands, lifting your chest off the floor", "Keep elbows slightly bent and shoulders away from ears", "Hold for 15–20 seconds", "Lower down slowly with an exhale"],
  },
  {
    id: "triangle-pose", name: "Triangle Pose", sanskrit: "Trikonasana", category: "adult", level: "Intermediate", image: trianglePose,
    desc: "Stretches legs, hips, and spine while strengthening knees and ankles.",
    benefits: "Flexibility, Core, Leg Strength",
    steps: ["Stand with feet wide apart", "Turn right foot out 90 degrees, left foot slightly in", "Extend arms out to the sides at shoulder height", "Reach right hand toward right foot, hinging at the hip", "Extend left arm straight up toward the ceiling", "Gaze up at your left hand", "Hold for 30 seconds and switch sides"],
  },
  {
    id: "downward-dog", name: "Downward Dog", sanskrit: "Adho Mukha Svanasana", category: "adult", level: "Beginner", image: downwardDog,
    desc: "A foundational pose that stretches the entire body and calms the mind.",
    benefits: "Full Body Stretch, Strength, Calm",
    steps: ["Start on all fours with wrists under shoulders", "Tuck your toes and lift your hips up and back", "Straighten your legs and press your heels toward the floor", "Press firmly through your palms, spreading fingers wide", "Keep your head between your arms, ears aligned with biceps", "Hold for 30 seconds to 1 minute"],
  },
  {
    id: "pigeon-pose", name: "Pigeon Pose", sanskrit: "Eka Pada Rajakapotasana", category: "adult", level: "Intermediate", image: pigeonPose,
    desc: "Deep hip opener that releases tension and improves flexibility.",
    benefits: "Hip Flexibility, Stress Relief, Mobility",
    steps: ["Start in Downward Dog", "Bring your right knee forward behind your right wrist", "Extend your left leg straight behind you", "Lower your hips toward the floor", "Walk your hands forward and lower your torso", "Rest your forehead on the ground or your forearms", "Hold for 30–60 seconds and switch sides"],
  },
  {
    id: "forward-fold", name: "Standing Forward Fold", sanskrit: "Uttanasana", category: "adult", level: "Beginner", image: forwardFold,
    desc: "Calms the mind while stretching hamstrings, calves, and hips.",
    benefits: "Hamstring Stretch, Calm, Blood Flow",
    steps: ["Stand with feet hip-width apart", "Exhale and hinge forward at the hips", "Let your head hang heavy", "Place fingertips or palms on the floor (or shins)", "Keep a slight bend in knees if needed", "Hold for 30 seconds, breathing deeply"],
  },
  {
    id: "cat-cow", name: "Cat-Cow Stretch", category: "children", level: "Beginner", image: catCowPose,
    desc: "Fun and gentle spinal movement perfect for kids. Alternating arch and round of the back.",
    benefits: "Flexibility, Spine Health, Fun",
    steps: ["Get on all fours like a table", "Inhale: drop belly, lift head (Cow)", "Exhale: round spine, tuck chin (Cat)", "Repeat 5–10 times slowly"],
  },
  {
    id: "butterfly-pose", name: "Butterfly Pose", sanskrit: "Baddha Konasana", category: "children", level: "Beginner", image: butterflyPose,
    desc: "Sit with soles together and gently flap knees like butterfly wings.",
    benefits: "Hip Flexibility, Relaxation, Fun",
    steps: ["Sit with your back straight", "Bring the soles of your feet together", "Hold your feet with your hands", "Gently flap your knees up and down like butterfly wings", "Hold still for 20 seconds"],
  },
  {
    id: "childs-pose", name: "Child's Pose", sanskrit: "Balasana", category: "children", level: "Beginner", image: childsPose,
    desc: "A restful pose that gently stretches hips, thighs, and ankles. Great for calming down.",
    benefits: "Rest, Hip Stretch, Calm",
    steps: ["Kneel on the floor with big toes touching", "Sit back on your heels", "Stretch your arms forward on the floor", "Rest your forehead on the ground", "Breathe deeply and relax for 30 seconds"],
  },
  {
    id: "seated-forward-bend", name: "Seated Forward Bend", sanskrit: "Paschimottanasana", category: "senior", level: "Gentle", image: seatedForwardBend,
    desc: "Gentle stretch for hamstrings and back. Can be done with a strap for support.",
    benefits: "Flexibility, Calm, Back Relief",
    steps: ["Sit with legs extended straight in front", "Inhale and lengthen your spine", "Exhale and gently fold forward from the hips", "Reach for your shins, ankles, or feet", "Use a strap around feet if needed", "Hold for 30 seconds, breathing gently"],
  },
  {
    id: "mountain-pose", name: "Mountain Pose", sanskrit: "Tadasana", category: "senior", level: "Gentle", image: mountainPose,
    desc: "Foundation pose perfect for seniors. Improves posture, balance, and body awareness.",
    benefits: "Posture, Balance, Grounding",
    steps: ["Stand with feet hip-width apart", "Distribute weight evenly on both feet", "Engage your thigh muscles gently", "Roll shoulders back and down", "Let arms hang naturally at your sides", "Stand tall as if a string pulls the crown of your head up", "Hold for 30 seconds, breathing steadily"],
  },
  {
    id: "gentle-twist", name: "Gentle Twist", category: "senior", level: "Gentle", image: gentleTwist,
    desc: "Seated spinal twist that aids digestion and relieves back tension gently.",
    benefits: "Digestion, Spine Mobility, Relief",
    steps: ["Sit comfortably in a chair or on the floor", "Inhale and lengthen your spine", "Exhale and gently twist to the right", "Place left hand on right knee, right hand behind you", "Look over your right shoulder", "Hold for 20 seconds and switch sides"],
  },
  {
    id: "bridge-pose", name: "Bridge Pose", sanskrit: "Setu Bandhasana", category: "senior", level: "Gentle", image: bridgePose,
    desc: "Strengthens legs and hips while gently stretching the spine.",
    benefits: "Hip Strength, Spine Stretch, Vitality",
    steps: ["Lie on your back with knees bent, feet flat on the floor", "Place arms alongside your body, palms down", "Press into your feet and lift your hips", "Keep thighs parallel, knees over ankles", "Hold for 15–20 seconds", "Lower down slowly, one vertebra at a time"],
  },
  {
    id: "legs-up-wall", name: "Legs Up the Wall", sanskrit: "Viparita Karani", category: "senior", level: "Gentle", image: legsUpWall,
    desc: "A restorative pose that improves circulation and relieves tired legs.",
    benefits: "Circulation, Relaxation, Leg Relief",
    steps: ["Sit sideways next to a wall", "Swing your legs up the wall as you lie back", "Scoot hips as close to the wall as comfortable", "Rest arms at your sides, palms up", "Close your eyes and breathe deeply", "Stay for 3–5 minutes"],
  },
  {
    id: "savasana", name: "Corpse Pose", sanskrit: "Savasana", category: "senior", level: "Gentle", image: savasana,
    desc: "Deep relaxation pose that calms the nervous system and reduces stress.",
    benefits: "Deep Relaxation, Stress Relief, Peace",
    steps: ["Lie flat on your back", "Let feet fall open naturally", "Place arms at your sides, palms facing up", "Close your eyes and relax every muscle", "Focus on slow, deep breathing", "Stay for 5–10 minutes"],
  },
  {
    id: "supine-twist", name: "Supine Spinal Twist", sanskrit: "Supta Matsyendrasana", category: "senior", level: "Gentle", image: supineTwist,
    desc: "A gentle lying-down twist that releases lower back tension and improves spinal mobility.",
    benefits: "Back Relief, Spine Mobility, Relaxation",
    steps: ["Lie on your back with arms extended to the sides", "Bend both knees and bring them to your chest", "Lower both knees to the right side", "Turn your head to the left", "Keep both shoulders on the floor", "Hold for 30 seconds and switch sides"],
  },
];
