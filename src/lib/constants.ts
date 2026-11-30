import { Achievement, Exercise, Rank } from "../types";

export const BRAND_NAME = "XERON";
export const BRAND_TAGLINE = "COMPETE WITHOUT LIMITS";
export const BRAND_SUBTITLE = "POWER • PASSION • PERFORMANCE";
export const BRAND_LOGO_URL = "https://plain-eeur-prod-public.komododecks.com/202607/23/S2H4Mmx90OSHnV1vEq3V/image.jpg";
export const OFFICIAL_WEBSITE_URL = "https://xeron-sports-397156999980.asia-southeast1.run.app";
export const OFFICIAL_CONTACT_EMAIL = "business.xeron@gmail.com";

export const RANKS: { rank: Rank; minXp: number; label: string; color: string; badgeGlow: string }[] = [
  { rank: 'E', minXp: 0, label: 'E RANK NOVICE', color: '#9CA3AF', badgeGlow: 'rgba(156, 163, 175, 0.4)' },
  { rank: 'D', minXp: 500, label: 'D RANK APPRENTICE', color: '#60A5FA', badgeGlow: 'rgba(96, 165, 250, 0.4)' },
  { rank: 'C', minXp: 1500, label: 'C RANK WARRIOR', color: '#34D399', badgeGlow: 'rgba(52, 211, 153, 0.4)' },
  { rank: 'B', minXp: 3500, label: 'B RANK VETERAN', color: '#FBBF24', badgeGlow: 'rgba(251, 191, 36, 0.4)' },
  { rank: 'A', minXp: 7500, label: 'A RANK CHAMPION', color: '#F97316', badgeGlow: 'rgba(249, 115, 22, 0.4)' },
  { rank: 'S', minXp: 15000, label: 'S RANK SUPREME', color: '#DC2626', badgeGlow: 'rgba(220, 38, 38, 0.6)' },
  { rank: 'XERON TITAN', minXp: 60000, label: 'XERON TITAN', color: '#F59E0B', badgeGlow: 'rgba(245, 158, 11, 0.9)' },
];

export function getRankFromLevel(level: number): Rank {
  if (level >= 100) return 'XERON TITAN';
  if (level >= 76) return 'S-RANK';
  if (level >= 51) return 'A';
  if (level >= 31) return 'B';
  if (level >= 16) return 'C';
  if (level >= 6) return 'D';
  return 'E';
}

export interface PlayerTitleInfo {
  minLevel: number;
  maxLevel: number | null;
  title: string;
  badge: string;
  description: string;
  isSupreme?: boolean;
}

export const PLAYER_TITLES: PlayerTitleInfo[] = [
  { minLevel: 1, maxLevel: 4, title: "Novice Initiate", badge: "🔰", description: "First steps into the XERON Athletic Nexus." },
  { minLevel: 5, maxLevel: 9, title: "Iron Aspirant", badge: "⚙️", description: "Hardening resolve through initial training discipline." },
  { minLevel: 10, maxLevel: 14, title: "Vanguard Striker", badge: "🗡️", description: "Leading the front line of daily performance." },
  { minLevel: 15, maxLevel: 19, title: "Shadow Enforcer", badge: "⚡", description: "Silent, focused execution in intense workout hours." },
  { minLevel: 20, maxLevel: 24, title: "Apex Gladiator", badge: "🛡️", description: "Dominated core workouts and physical limits." },
  { minLevel: 25, maxLevel: 29, title: "Cybernetic Specialist", badge: "🤖", description: "Precision metrics tracking and biometric mastery." },
  { minLevel: 30, maxLevel: 34, title: "Overlord Juggernaut", badge: "💥", description: "Unstoppable momentum across high intensity sets." },
  { minLevel: 35, maxLevel: 39, title: "Quantum Dominator", badge: "🌌", description: "Breaking spatial boundaries of endurance." },
  { minLevel: 40, maxLevel: 44, title: "Hyperion Warlord", badge: "⚔️", description: "Commanding supreme athletic power." },
  { minLevel: 45, maxLevel: 49, title: "Eclipse Sovereign", badge: "🌒", description: "Outshining competition through relentless consistency." },
  { minLevel: 50, maxLevel: 54, title: "Immortal Titan", badge: "🏛️", description: "Halfway to Godhood. Unshakable physical foundation." },
  { minLevel: 55, maxLevel: 59, title: "Aetherial Phantom", badge: "👻", description: "Moving with ghostlike speed and fluid form." },
  { minLevel: 60, maxLevel: 64, title: "Celestial Conqueror", badge: "✨", description: "Reaching cosmic heights of strength." },
  { minLevel: 65, maxLevel: 69, title: "Void Sentinel", badge: "🔮", description: "Guardian of absolute physical perfection." },
  { minLevel: 70, maxLevel: 74, title: "Infinite Monarch", badge: "👑", description: "Ruling over athletic challenges effortlessly." },
  { minLevel: 75, maxLevel: 79, title: "Omega Overlord", badge: "🔥", description: "Peak tier authority in the XERON hierarchy." },
  { minLevel: 80, maxLevel: 84, title: "Supernova Vanguard", badge: "🌟", description: "Radiating raw energy through every rep." },
  { minLevel: 85, maxLevel: 89, title: "Galactic Behemoth", badge: "🪐", description: "Monstrous power beyond earthly limits." },
  { minLevel: 90, maxLevel: 94, title: "Absolute Sovereign", badge: "💎", description: "Flawless mastery over body and mind." },
  { minLevel: 95, maxLevel: 99, title: "Prime Emperor", badge: "🦅", description: "Pinnacle human performance before ascension." },
  { minLevel: 100, maxLevel: null, title: "XERON UNBOUND EMPEROR", badge: "👑⚡", description: "SUPREME UNBOUND EMPEROR. Transcended human limits.", isSupreme: true },
];

export function getTitleFromLevel(level: number): PlayerTitleInfo {
  for (const t of PLAYER_TITLES) {
    if (t.maxLevel === null) {
      if (level >= t.minLevel) return t;
    } else {
      if (level >= t.minLevel && level <= t.maxLevel) return t;
    }
  }
  return PLAYER_TITLES[PLAYER_TITLES.length - 1];
}

export function getRankForXp(totalXp: number): Rank {
  // Backwards compatibility alias
  return 'E';
}

export function getXpForLevel(level: number): number {
  return Math.floor(100 * Math.pow(level, 1.35));
}

export const EXERCISE_IMAGES: Record<string, string> = {
  // CHEST
  "Standard Push-Ups": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgxeMD0Fg83YHBRhk-c_VUGxq_XhzKjCLp_EgDeCtZEQ&s=10",
  "Incline Box Push-Ups": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIWzFojqQJjtgrU1ley-6fCKfqZhsuc5OGF2H4ffSkrA&s=10",
  "Decline Elevated Push-Ups": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKjNrnX4k3NBbE59GQyJDtKL_j2NflgNk5EatI4i89HA&s=10",
  "Diamond Close-Grip Push-Ups": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT418H0frWg1YdewU1AMX9iQkWVS_yzLkGwcbctxBn5vg&s=10",
  "Parallel Bar Chest Dips": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7fm74luxTTofVulKSwr7bEWXayXPS_fCufXdpuo3mgg&s=10",
  "Flat Dumbbell Press": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVMKtGdQ-1GmiSDUd8lA-Bi0OYwgDAxSARLvnto2PMHQ&s=10",
  "Incline Dumbbell Chest Flyes": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqZWWchbVX2u4lf2IItTCd2kIvLRlgfBaIlf1C5MTkGg&s=10",
  "Wide-Grip Pectoral Push-Ups": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQEdFnMz7KnoH4hAN1oV7TQOGhSq6LhVq5fgS0BbDe6g&s=10",
  "Archer Unilateral Push-Ups": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1eHmxxuD_GKRSU3II4CNm9Cnb5TxaBefDKSro8C7K4Q&s=10",
  "Standing Svend Plate Squeeze": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStto3gc_M4xAtOrbSdFwWPSq9DY19PcnezBCB8OlU-cg&s=10",

  // BACK
  "Inverted Australian Rows": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDJbU3TbgH3gb20kxiC_uzqBWrEbpsI5IVu0ojQbX-AQ&s=10",
  "Underhand Supinated Chin-Ups": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROuiZOFGLGD14GZpp2kxNr8lBxOLWuo54K373bElFsog&s=10",
  "Overhand Wide-Grip Pull-Ups": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkSlB3OnGi6EryVYXhlQXf-M-6b1HQRH33isoFlwQ9yw&s=10",
  "Bent-Over Dumbbell Rows": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoaPupIVW4h9LTLbJfaOEEkL0Rb4gw27HZMeClkviyJg&s=10",
  "Single-Arm Dumbbell Row": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3r8T_dXbNVrlve2CTII0zACyDq7Sh8eM7I14pFmbMdg&s=10",
  "Superman Back Extensions": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMsHyRiN7OV3lZ-LLmsNRX0nz_6R5nkz4HUS5egIB-0A&s=10",
  "Resistance Band Lat Pulldown": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRv7Qtz8sdH4VE4c29TL7Lm6gnrr39kYBYHC8vvj7t_A&s=10",
  "High-to-Low Rear Delt Face Pulls": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEGIaZtFlAbq6PNxzXlifJpVfR9QLolgQV36bQWR7kew&s=10",
  "Plank Dumbbell Renegade Rows": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiJNbfri6z1ysXuJNReTyUByiMB4RuTXGbDxVKkYq9-w&s=10",
  "Bodyweight Hinge Good Mornings": "https://liftmanual.com/wp-content/uploads/2023/04/bodyweight-good-morning.jpg",

  // SHOULDERS
  "Elevated Pike Push-Ups": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi6OZgJNDj2Lbub3RhA6ZFtSEGrrQ4BUUO02xPIdtVBw&s=10",
  "Standing Dumbbell Overhead Press": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUFkQxCj4vBWh4k2-CEvKXcPeoeZ2RyGz67uMDlaGIQQ&s=10",
  "Standing Dumbbell Lateral Raises": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkT38gcamLrPMCk30iAYQGVk6ufjxJRQ8o0ExK5sOplA&s=10",
  "Alternating Dumbbell Front Raises": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVLhhN1cQ7Uu8p_k6eOZ3InwaXnGWURZZmmSihw0l49g&s=10",
  "Rear Delt Bent-Over Flyes": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTObBIHbArZ5Fl-g54hKAAYQ7vbUpz-Cp_K6h_JVTkGiw&s=10",
  "Rotational Arnold Shoulder Press": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQfNHbzezxEBB12pNPMHKhWWDYl2iiHhmr2EZ80YIYHw&s=10",
  "Wall-Assisted Handstand Push-Ups": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIgxJlBHuDt72vTDN_WzI_PWxNvJMXrxUZCs_fYfdtVw&s",
  "Heavy Dumbbell Trap Shrugs": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScMVDB0DosMlixejsnATi6bEFsMs9UoCRE0gHSMSjb6w&s=10",
  "Dynamic Crab Walk Shoulder Reach": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3Fnmx7gWwsF6FpFP0KBJwtUb9Lpxwxkrme3wmcKjnqA&s=10",
  "Rotator Cuff Cuban Press": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnQMhE4x19bUZrTnC9ppp3Hk05gE9rmR7smFI1TDwqIQ&s=10",

  // ARMS
  "Dumbbell Standing Bicep Curls": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbVOyXOJY2cZY9KlI7uFrvPfYsJw0T8RUW7dHwzoytow&s=10",
  "Elevated Bench Tricep Dips": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR0IIagvrfVDDAI9wNat_4sm6GxQ16tAKJdo-busb9AA&s=10",
  "Neutral Grip Hammer Curls": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdXBmwt9IkQEuZF6v3UjUWWUaSHZYf4cDHcm8sKuKBvA&s=10",
  "Overhead Dumbbell Extension": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlGk_85P-rgPetdxElTPEgpJ-1tbFu9OI5ZmxQYjSx3Q&s=10",
  "Seated Isolation Concentration Curls": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6H8GzTXtQX8SgWNbqIshr7k8UH21M4G-BhbtLAf3avA&s=10",
  "Bent-Over Tricep Kickbacks": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThLX3IRWjcqwhM5UCeCxMkZHVgVdPAFtIlJzlT46q-JQ&s=10",
  "Pronated Forearm Reverse Curls": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyUmjU_39LGEZDRp_IexFG7D66-XCLF7MSyoy3jLB9UA&s=10",
  "Supine Dumbbell Skull Crushers": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHbA7FALJLhWauRRkw-bt_yB8iE-CfzZ0dx7ySrnfvuw&s=10",
  "Peak Isometric Chin-Up Hold": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5DODy42qUu8UkYHmqcNB7RmdDDcvDl80ai14QbdJGAg&s=10",
  "Close-Grip Cobra Push-Downs": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgb26cXSpxJBbgxpzYvaHLAhx309GJVixCH3cCE8IJSQ&s=10",

  // LEGS
  "Bodyweight Air Squats": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcYYZtTmCCy7MyOLYnRhOaHp-l6DYl-wAKPAtW1RqtKQ&s=10",
  "Walking Forward Lunges": "https://trainingstation.co.uk/cdn/shop/articles/Lunges-movment_61dfd410-9e18-4601-8779-840ea78640fa_600x.webp?v=1784132323",
  "Rear-Foot Elevated Split Squats": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuzgjEzFPguOx5dyJ-bIr5CloH8l7PtgmHJa8Y5eh5wg&s=10",
  "Dumbbell Romanian Deadlifts": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRthZetlZ_FAdbrnYCZnxD5bQoyBDZnO6Nfm_rDD_4kYQ&s=10",
  "Single-Leg Hip Glute Bridges": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV2BXss26jDoptrmPYw4u7CzZB2WQg2J0qGI4RigrauQ&s=10",
  "Standing Elevated Calf Raises": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJcHuxFpoBrHzLthGvGXFctyYbx03rzCA1ItK8TaP-Gw&s=10",
  "Explosive Plyometric Jump Squats": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2HpzscS-BzKmQi-o20yS8s2bZT8Zs9OyivZ7Whlm4Xw&s=10",
  "Wide-Stance Sumo Squats": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0JM9uyKCgnhI1Y6WVw7VSns3Txz6q-5YBtrYJUWobiw&s=10",
  "High Box Dynamic Step-Ups": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-OEomuccUIVu9NNLsg57LlZtsO1eRmkpoq5tO6UrmMA&s=10",
  "Isometric Quad Wall Sit Hold": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUlXJpKUPVawkabs-fzoE6sAVxdi4a_Qcp9j1x4ga_tlgSF7DT6CdmFL_M&s=10",

  // CORE
  "Forearm Core Plank": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9lwQ2T7YllaIaZbUCY1JUrwgjL3uxoR_2icSdeHH5yQ&s=10",
  "Tactical Abdominal Crunches": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfXhV_RflhRROeOfYpbhGDWTEiksIr-Lhb4B82w85UBA&s=10",
  "Seated Rotational Russian Twists": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF-uUCKpHqb5euQQn2qlmLru_N0E90Y05GOM6__td3bQ&s=10",
  "Lying Straight Leg Raises": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCYtIMywLiSaFzyu10MPpvTopQil2i7EKsA2Y26ZuL-w&s=10",
  "Explosive Mountain Climbers": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo-fM1tf5tapYjL6cwler7RbY4RKP4yOoH8amlFDk15g&s=10",
  "Side Oblique Plank Hold": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQb1ZUgs0r3N5wE2NQi0oo75ucqO2kLjvOOMt3P0oBzg&s=10",
  "Cross-Body Bicycle Crunches": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQb1ZUgs0r3N5wE2NQi0oo75ucqO2kLjvOOMt3P0oBzg&s=10",
  "Gymnastic Hollow Body Hold": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbVNN4GqNmnfh0bcwUVVSSqyg7bgtxvdRN9IUWVjazpg&s=10",
  "Dynamic Lower Ab Flutter Kicks": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqQ_XAZe5HRDOjC58fj-ycVMM3G1btCmNlg_AFjBVKcg&s=10",
  "Kneeling Ab Wheel / Slide Rollout": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYtSitW34cBLDrT8Qi1IsYJCN8K2ODb7npemAn6hrdFg&s=10",

  // CARDIO
  "Explosive Jumping Jacks": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLLTpzximZhubRp4fG8T7owMcLnrkpx-EsmGJQW_16Xg&s=10",
  "Rapid High Knee Sprints": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqKVXGKCT0U-yrgZnNmwEsimFqQvmUBghOOPmKL6NP8w&s=10",
  "Tactical Shadow Boxing": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVNBktMWASG5LT_oYFXBmsNw3BozQ9pSnF0flZhN5K7g&s=10",
  "Dynamic Lateral Skater Jump": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNKAPIb6g0X8usq20UNh8A4E0xq3oMxMR5soX7cNqxWA&s=10",
  "Speed Jump Rope Simulation": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS72ywH9fptMWHpiVDFXXOGwa45ADPzW2YpYD2joyN27g&s=10",
  "Fast Cadence Butt Kicks": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDzbuQvOCJq12rGPyJESpCNkGwqPSzea90NvV4ixRwNA&s=10",
  "Locomotive Bear Crawl Sprints": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSURPb_rGcs42wKQfKK-zdxVjDaBJhpiu5oX7BinWTblA&s=10",
  "Explosive Vertical Tuck Jumps": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS58JkpnFhY4nilDqDz23lTMHPPFCOpEKmgtqI-uKDz4g&s=10",
  "Explosive Plyo Star Jumps": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEoGcNSoTfYn2p4sI2olF0LKV00QnGW-BezFTXxUz-hA&s=10",

  // MOBILITY / STRETCHING
  "Full Body Mobility & Stretching Flow": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc3Lx1DneRXhmMvk1LwFfVeJ7WZLuTPEs9L0b2i4u3Qw&s=10",
  "Cat-Cow Spinal Articulation Flow": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp-VsojjHgFfo_wBRRNyG0onSsc7JODSEXZcSogZHMbA&s=10",
  "World's Greatest Stretch & T-Spine Opener": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsYno4Fi4F4ZJvg7jvEQbtxDMYhHqkS7sld08K7b4otA&s=10",
  "Deep Pigeon Pose Hip Opener": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTqhTXrfwI-Uu2IEvY7HFr3nubWbzWfdbB4cDiMdWpPQ&s=10",
  "Prone Cobra Abdominal Extension": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs9g1lYH91GQyr9mZ1MHBqC-yvb46luy4h-ZPgkkiJSQ&s=10",
  "Decompressing Child's Pose": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUeKrV2PO9Zi-frqysKIOqjWOHJ06PfqszIt5tKONF7A&s=10",
  "Side-Lying Thoracic Windmills": "https://tinyurl.com/ybf22sny",
  "Dynamic Hamstring Sweeps": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ3qiVOpQQkui3TtFqhYQX56vicrLLErQbJMseU0Razw&s",
  "Corner Doorway Pectoral Opener": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrSuyfhFn2HLPlrFl2vIUlUqcw5AnyGmlHzFf4lGG2ZA&s=10",
  "Seated Butterfly Hip & Adductor Stretch": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF2cDAxWp3fa0lCyU1uJvW87UAyD6-8ouZvy-1OUKNDA&s=10",
};

export function getExerciseImageUrl(exerciseName: string, directUrl?: string): string | undefined {
  if (directUrl) return directUrl;
  return EXERCISE_IMAGES[exerciseName];
}

export const INITIAL_EXERCISES: Exercise[] = [
  // ==========================================
  // CHEST (10 Exercises)
  // ==========================================
  {
    id: "ex_pushups",
    name: "Standard Push-Ups",
    category: "Chest",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 15,
    restPeriodSeconds: 45,
    equipmentRequired: "None (Bodyweight)",
    instructions: [
      "Place hands slightly wider than shoulder-width apart on the floor.",
      "Engage your core, squeeze glutes, and maintain a rigid plank line from head to heels.",
      "Lower your chest until it touches or hovers 1 inch above the floor.",
      "Drive through your palms explosively to return to full arm extension."
    ],
    startingPosition: "High plank position, wrists under shoulders, neutral neck alignment.",
    bodyAlignment: "Straight spinal alignment. Do not sag hip or flare elbows beyond 45 degrees.",
    keyCues: ["Screw palms into floor", "Brace core like receiving a punch", "Inhale down, exhale up"],
    primaryMuscles: ["Pectoralis Major", "Triceps Brachii", "Anterior Deltoids"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Starting Setup (High Plank)", description: "Hands firmly planted, elbows turned inward at 45 degrees.", diagramSvgType: "pushup_start" },
      { stepNumber: 2, title: "Chest Depth Execution", description: "Lower body under control until chest hovers just above the ground.", diagramSvgType: "pushup_end" }
    ]
  },
  {
    id: "ex_incline_pushups",
    name: "Incline Box Push-Ups",
    category: "Chest",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 15,
    restPeriodSeconds: 45,
    equipmentRequired: "Bench or Elevated Box",
    instructions: [
      "Place hands on an elevated surface like a bench or box, slightly wider than shoulder width.",
      "Step feet back until body forms a straight line from head to heels.",
      "Lower your chest toward the bench with controlled tempo.",
      "Press through palms to lockout arms, targeting lower and mid pectorals."
    ],
    startingPosition: "Elevated plank stance with hands firmly on a sturdy bench.",
    bodyAlignment: "Keep neck neutral and spine rigid throughout the press.",
    keyCues: ["Keep core tight", "Press smoothly without body arching", "Control descent"],
    primaryMuscles: ["Pectoralis Major (Lower/Mid)", "Triceps", "Anterior Deltoids"],
    xpReward: 30,
    visualSteps: [
      { stepNumber: 1, title: "Incline Setup", description: "Hands on elevated box, body straight at 45 degree tilt.", diagramSvgType: "pushup_start" },
      { stepNumber: 2, title: "Bench Touch", description: "Lower sternum gently to touch box edge, then drive back up.", diagramSvgType: "pushup_end" }
    ]
  },
  {
    id: "ex_decline_pushups",
    name: "Decline Elevated Push-Ups",
    category: "Chest",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "10 - 12 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 60,
    equipmentRequired: "Bench / Chair for feet",
    instructions: [
      "Place toes on an elevated bench or step, with hands on the floor.",
      "Brace core and lower chest toward the floor, keeping elbows angled back at 45 degrees.",
      "Press back up explosively to place maximum mechanical load on upper clavicular chest."
    ],
    startingPosition: "Feet elevated on bench, hands shoulder-width on floor.",
    bodyAlignment: "Avoid hip sagging. Keep neck aligned with spine.",
    keyCues: ["Focus on upper chest flex", "Keep elbows tucked slightly", "Squeeze at top"],
    primaryMuscles: ["Clavicular Pectoralis (Upper Chest)", "Anterior Deltoids", "Triceps"],
    xpReward: 45,
    visualSteps: [
      { stepNumber: 1, title: "Elevated Feet Setup", description: "Feet placed high, hands flat on floor.", diagramSvgType: "pushup_start" },
      { stepNumber: 2, title: "Upper Chest Press", description: "Lower head and chest to floor, then drive up.", diagramSvgType: "pushup_end" }
    ]
  },
  {
    id: "ex_diamond_pushups",
    name: "Diamond Close-Grip Push-Ups",
    category: "Chest",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "10 - 12 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 50,
    equipmentRequired: "None (Bodyweight)",
    instructions: [
      "Place index fingers and thumbs together on the floor to form a diamond shape under center chest.",
      "Lower body until center sternum touches the hands.",
      "Press back up aggressively, focusing on inner chest cleavage and tricep contraction."
    ],
    startingPosition: "High plank with hands centered together forming a diamond triangle.",
    bodyAlignment: "Keep elbows tucked close to ribcage throughout movement.",
    keyCues: ["Squeeze inner chest at top", "Keep elbows tucked", "Maintain flat core"],
    primaryMuscles: ["Inner Pectoralis", "Triceps Brachii (Lateral/Medial Head)", "Anterior Deltoids"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Diamond Hand Placement", description: "Thumbs and index fingers touching under sternum.", diagramSvgType: "pushup_start" },
      { stepNumber: 2, title: "Inner Chest Lockout", description: "Lower sternum to hand diamond, then press back up.", diagramSvgType: "pushup_end" }
    ]
  },
  {
    id: "ex_chest_dips",
    name: "Parallel Bar Chest Dips",
    category: "Chest",
    difficulty: "Advanced",
    targetSets: 3,
    targetRepsOrDuration: "8 - 12 reps",
    isDuration: false,
    targetValue: 10,
    restPeriodSeconds: 60,
    equipmentRequired: "Parallel Bars / Dip Station",
    instructions: [
      "Mount dip bars with locked arms, torso tilted slightly forward at 30 degrees.",
      "Bend elbows to lower hips and torso until shoulders stretch below elbows.",
      "Press through palms to push body back to starting lockout."
    ],
    startingPosition: "Full support lock on parallel bars, knees bent, torso leaned forward.",
    bodyAlignment: "Maintain 30 degree forward torso angle to bias chest over triceps.",
    keyCues: ["Lean forward for chest", "Lower until 90 degree elbow bend", "Drive hard"],
    primaryMuscles: ["Lower Pectoralis Major", "Anterior Deltoid", "Triceps"],
    xpReward: 50,
    visualSteps: [
      { stepNumber: 1, title: "Support Lockout", description: "Arms extended, slight forward torso lean.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Deep Stretch", description: "Lower torso until chest stretches, then press up.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_db_bench_press",
    name: "Flat Dumbbell Press",
    category: "Chest",
    difficulty: "Intermediate",
    targetSets: 4,
    targetRepsOrDuration: "10 - 12 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 60,
    equipmentRequired: "Dumbbells & Flat Bench",
    instructions: [
      "Lie back on bench with a dumbbell in each hand held at outer chest level.",
      "Plant feet firmly on the floor and retract shoulder blades into the bench.",
      "Press dumbbells upward over sternum until arms extend with slight bend.",
      "Lower under control back to deep chest stretch."
    ],
    startingPosition: "Flat on bench, dumbbells over chest, shoulder blades retracted.",
    bodyAlignment: "Maintain natural lumbar arch, feet flat on floor.",
    keyCues: ["Retract scapula", "Drive through heels", "Squeeze chest at top"],
    primaryMuscles: ["Pectoralis Major", "Anterior Deltoids", "Triceps"],
    xpReward: 45,
    visualSteps: [
      { stepNumber: 1, title: "Bottom Stretch", description: "Dumbbells at chest height, elbows flared 45 degrees.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Peak Contraction", description: "Press dumbbells together above mid-chest.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_db_flyes",
    name: "Incline Dumbbell Chest Flyes",
    category: "Chest",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 50,
    equipmentRequired: "Dumbbells & Incline Bench",
    instructions: [
      "Lie on an incline bench (30 degrees) holding dumbbells straight up above chest.",
      "With a soft elbow bend, open arms wide laterally in an arc until chest feels deep stretch.",
      "Contract pectorals to hug arms back together above upper chest."
    ],
    startingPosition: "Arms Extended over upper chest on 30-degree incline bench.",
    bodyAlignment: "Maintain fixed 15-degree bend in elbows throughout movement.",
    keyCues: ["Hug a big tree", "Feel pectoral stretch", "Do not bend elbows into press"],
    primaryMuscles: ["Upper Pectoralis Major", "Anterior Deltoids"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Wide Arc Stretch", description: "Open arms wide until deep stretch in upper chest.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Pectoral Squeeze", description: "Bring dumbbells together above chest with soft elbows.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_wide_pushups",
    name: "Wide-Grip Pectoral Push-Ups",
    category: "Chest",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 15,
    restPeriodSeconds: 45,
    equipmentRequired: "None (Bodyweight)",
    instructions: [
      "Set hands 1.5 times wider than standard shoulder width on floor.",
      "Lower body down smoothly, placing high stretch on outer pectoral fibers.",
      "Press through outer palms to return to full lockout."
    ],
    startingPosition: "Plank with wide hand stance, fingers pointing slightly outward.",
    bodyAlignment: "Keep hips level, avoid sagging lumbar.",
    keyCues: ["Wide hand base", "Focus on chest stretch", "Drive palms into floor"],
    primaryMuscles: ["Outer Pectoralis Major", "Anterior Deltoid"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Wide Setup", description: "Hands set wide apart on mat.", diagramSvgType: "pushup_start" },
      { stepNumber: 2, title: "Deep Stretch Press", description: "Lower chest to ground feeling wide chest activation.", diagramSvgType: "pushup_end" }
    ]
  },
  {
    id: "ex_archer_pushups",
    name: "Archer Unilateral Push-Ups",
    category: "Chest",
    difficulty: "Advanced",
    targetSets: 3,
    targetRepsOrDuration: "8 - 10 reps per side",
    isDuration: false,
    targetValue: 16,
    restPeriodSeconds: 60,
    equipmentRequired: "None (Bodyweight)",
    instructions: [
      "Assume a very wide push-up stance.",
      "Lower body toward right side, bending right arm while keeping left arm completely straight out.",
      "Push up through right palm, then alternate or complete set on one arm."
    ],
    startingPosition: "Ultra-wide plank with core fully locked.",
    bodyAlignment: "Torso shifts laterally over bent arm while opposite arm acts as kickstand.",
    keyCues: ["Shift body over active arm", "Keep opposite arm straight", "Maximum bodyweight load"],
    primaryMuscles: ["Pectoralis Major (Unilateral)", "Core", "Triceps"],
    xpReward: 55,
    visualSteps: [
      { stepNumber: 1, title: "Lateral Shift", description: "Lower torso directly toward one hand while extending other.", diagramSvgType: "pushup_start" },
      { stepNumber: 2, title: "Unilateral Drive", description: "Drive up using primary working pectoral.", diagramSvgType: "pushup_end" }
    ]
  },
  {
    id: "ex_svend_press",
    name: "Standing Svend Plate Squeeze",
    category: "Chest",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "15 - 20 reps",
    isDuration: false,
    targetValue: 20,
    restPeriodSeconds: 30,
    equipmentRequired: "Weight Plate or Dumbbell",
    instructions: [
      "Stand tall holding a weight plate pinched tightly between palms at chest height.",
      "Press plate horizontally forward until arms reach full extension while squeezing palms together fiercely.",
      "Pull plate back to chest under constant contraction."
    ],
    startingPosition: "Standing, plate pressed between flat open palms at sternum.",
    bodyAlignment: "Upright torso, shoulders retracted.",
    keyCues: ["Crush plate between palms", "Constant pectoral tension", "Control extension"],
    primaryMuscles: ["Inner Pectoralis Major", "Anterior Deltoids"],
    xpReward: 30,
    visualSteps: [
      { stepNumber: 1, title: "Chest Pinch", description: "Compress weight between palms at sternum.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Full Forward Press", description: "Extend arms straight out while maintaining inward squeeze.", diagramSvgType: "generic" }
    ]
  },

  // ==========================================
  // BACK (10 Exercises)
  // ==========================================
  {
    id: "ex_pullups",
    name: "Overhand Wide-Grip Pull-Ups",
    category: "Back",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "8 - 10 reps",
    isDuration: false,
    targetValue: 10,
    restPeriodSeconds: 60,
    equipmentRequired: "Pull-Up Bar",
    instructions: [
      "Grasp pull-up bar with overhand grip wider than shoulder width.",
      "Hang with full arm extension, then depress scapula down and back.",
      "Pull chest up to bar until chin clears the bar level.",
      "Lower under control for a 3-second descent to dead hang."
    ],
    startingPosition: "Dead hang from overhead bar, overhand wide grip.",
    bodyAlignment: "Avoid swinging or kicking legs. Maintain tight hollow core.",
    keyCues: ["Drive elbows down to hips", "Lead with chest", "Control descent"],
    primaryMuscles: ["Latissimus Dorsi", "Rhomboids", "Teres Major", "Biceps"],
    xpReward: 45,
    visualSteps: [
      { stepNumber: 1, title: "Dead Hang Setup", description: "Grip bar wide, engage latissimus dorsi.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Chin Over Bar", description: "Pull chest up to bar with driving elbows.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_chinups",
    name: "Underhand Supinated Chin-Ups",
    category: "Back",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "8 - 12 reps",
    isDuration: false,
    targetValue: 10,
    restPeriodSeconds: 60,
    equipmentRequired: "Pull-Up Bar",
    instructions: [
      "Grasp pull-up bar with underhand palms-facing-you grip at shoulder width.",
      "Pull body straight up until chin easily passes above the bar.",
      "Squeeze biceps and lats at peak position before lowering smoothly."
    ],
    startingPosition: "Full arm extension hang, supinated underhand grip.",
    bodyAlignment: "Keep core tight to eliminate leg momentum.",
    keyCues: ["Pull sternum toward bar", "Squeeze peak bicep & lat tension"],
    primaryMuscles: ["Latissimus Dorsi", "Biceps Brachii", "Brachialis"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Underhand Hang", description: "Palms facing body, shoulder-width grip.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Peak Supinated Drive", description: "Pull chest up to touch bar.", diagramSvgType: "bicep_flex" }
    ]
  },
  {
    id: "ex_inverted_rows",
    name: "Inverted Australian Rows",
    category: "Back",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 45,
    equipmentRequired: "Low Bar / Rings / TRX",
    instructions: [
      "Lie underneath a low bar set at waist height, gripping bar overhand.",
      "Extend legs forward on heels, forming a straight inverted plank.",
      "Pull chest up to touch the bar by retracting shoulder blades together.",
      "Lower under control back to full arm extension."
    ],
    startingPosition: "Hanging underneath bar, straight heels-grounded stance.",
    bodyAlignment: "Body forms a rigid straight line from heels to ears.",
    keyCues: ["Pinch shoulder blades", "Touch sternum to bar", "No sagging hips"],
    primaryMuscles: ["Rhomboids", "Mid Trapezius", "Latissimus Dorsi", "Rear Delts"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Inverted Plank", description: "Hang beneath bar with straight heels.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Sternum Contact", description: "Pull chest directly into bar, squeezing mid-back.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_bentover_rows",
    name: "Bent-Over Dumbbell Rows",
    category: "Back",
    difficulty: "Intermediate",
    targetSets: 4,
    targetRepsOrDuration: "10 - 12 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 50,
    equipmentRequired: "Dumbbells",
    instructions: [
      "Hinge at hips to 45 degrees with flat spine and knees slightly soft.",
      "Hold dumbbells hanging straight down at arm's length.",
      "Row weights up toward hip pockets, elbows driving back behind torso.",
      "Squeeze mid-back at top before lowering smoothly."
    ],
    startingPosition: "Hinged forward stance, flat spine, weights hanging.",
    bodyAlignment: "Keep neck neutral, do not round lower back.",
    keyCues: ["Pull elbows to hips", "Squeeze shoulder blades", "Keep back flat"],
    primaryMuscles: ["Latissimus Dorsi", "Rhomboids", "Erector Spinae"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Hinge Setup", description: "Back flat at 45 degree angle, arms hanging.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Elbow Drive", description: "Row dumbbells up into hip crease.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_single_arm_db_row",
    name: "Single-Arm Dumbbell Row",
    category: "Back",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "10 - 12 reps per arm",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 45,
    equipmentRequired: "Dumbbell & Bench",
    instructions: [
      "Place left knee and left hand on a bench with flat torso parallel to floor.",
      "Hold dumbbell in right hand hanging straight down.",
      "Pull dumbbell up to right hip pocket with deep lat contraction.",
      "Lower weight with full stretch at bottom."
    ],
    startingPosition: "Supported 3-point stance on bench, flat neutral spine.",
    bodyAlignment: "Prevent torso rotation during the row.",
    keyCues: ["Drive elbow straight back", "Unilateral focus", "No twisting back"],
    primaryMuscles: ["Latissimus Dorsi", "Rhomboids", "Rear Deltoids"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "3-Point Support", description: "Knee and hand on bench, arm hanging straight.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Lat Pocket Lockout", description: "Row weight directly to hip crease.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_superman_hold",
    name: "Superman Back Extensions",
    category: "Back",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "45 seconds hold",
    isDuration: true,
    targetValue: 45,
    restPeriodSeconds: 30,
    equipmentRequired: "Mat",
    instructions: [
      "Lie face down on mat with arms extended overhead.",
      "Simultaneously lift chest, arms, and thighs off the floor by squeezing glutes and back muscles.",
      "Hold raised position with eyes facing floor.",
      "Lower gently after prescribed duration."
    ],
    startingPosition: "Prone position flat on belly with arms and legs long.",
    bodyAlignment: "Keep neck neutral; do not strain chin upward.",
    keyCues: ["Squeeze lower back & glutes", "Reach long", "Keep breathing"],
    primaryMuscles: ["Erector Spinae", "Gluteus Maximus", "Hamstrings", "Lower Traps"],
    xpReward: 30,
    visualSteps: [
      { stepNumber: 1, title: "Prone Lift", description: "Chest, arms, and feet elevated off floor.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_lat_pulldown",
    name: "Resistance Band Lat Pulldown",
    category: "Back",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 15,
    restPeriodSeconds: 40,
    equipmentRequired: "Resistance Band or Pulley",
    instructions: [
      "Anchor band overhead and kneel or sit with chest held high.",
      "Grasp band handles overhead with arms fully extended.",
      "Pull band handles down to collarbone level, driving elbows downward and back.",
      "Return slowly to full overhead extension stretch."
    ],
    startingPosition: "Kneeling upright, band taut in extended hands overhead.",
    bodyAlignment: "Slight 10 degree chest tilt toward ceiling.",
    keyCues: ["Pull with lats not hands", "Drive elbows into back pockets", "Squeeze"],
    primaryMuscles: ["Latissimus Dorsi", "Teres Major", "Biceps"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Overhead Reach", description: "Arms fully extended reaching up to band anchor.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Collarbone Pull", description: "Pull band down to upper chest level.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_face_pulls",
    name: "High-to-Low Rear Delt Face Pulls",
    category: "Back",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "15 - 20 reps",
    isDuration: false,
    targetValue: 15,
    restPeriodSeconds: 40,
    equipmentRequired: "Resistance Band / Cable Rope",
    instructions: [
      "Attach band at eye level and grip with overhand thumbs-back position.",
      "Step back for tension, then pull rope/band directly toward forehead.",
      "Separate hands at face level, externally rotating shoulders.",
      "Pause for 1 second in double-bicep flex pose before resetting."
    ],
    startingPosition: "Standing tall, arms extended forward toward high anchor.",
    bodyAlignment: "Keep neck tall and glutes engaged to prevent arching.",
    keyCues: ["Pull to forehead", "External shoulder rotation", "Squeeze rear delts"],
    primaryMuscles: ["Rear Deltoids", "Rhomboids", "Infraspinatus", "Upper Traps"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "High Band Grip", description: "Band taut at eye level.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "External Rotation", description: "Pull band to face with elbows high and wide.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_renegade_row",
    name: "Plank Dumbbell Renegade Rows",
    category: "Back",
    difficulty: "Advanced",
    targetSets: 3,
    targetRepsOrDuration: "10 reps per side",
    isDuration: false,
    targetValue: 20,
    restPeriodSeconds: 60,
    equipmentRequired: "Dumbbells",
    instructions: [
      "Set up in high plank position holding dumbbells on the floor, feet wide.",
      "Row right dumbbell to right hip while balancing rigidly on left arm without twisting hips.",
      "Return dumbbell to floor and repeat on left side."
    ],
    startingPosition: "High dumbbell plank, feet shoulder-width apart for stability.",
    bodyAlignment: "Maintain flat hips parallel to floor; avoid hip twisting.",
    keyCues: ["Anti-rotation core lock", "Row smoothly", "Spread feet for base"],
    primaryMuscles: ["Latissimus Dorsi", "Obliques", "Transverse Abdominis", "Rear Delts"],
    xpReward: 50,
    visualSteps: [
      { stepNumber: 1, title: "Plank Stance", description: "Dumbbell plank with wide feet.", diagramSvgType: "plank_form" },
      { stepNumber: 2, title: "Row Drive", description: "Row one weight to hip crease while holding core flat.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_good_mornings",
    name: "Bodyweight Hinge Good Mornings",
    category: "Back",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "15 reps",
    isDuration: false,
    targetValue: 15,
    restPeriodSeconds: 40,
    equipmentRequired: "None (Bodyweight)",
    instructions: [
      "Stand tall with feet hip-width apart, fingers placed lightly behind head.",
      "Hinge at hips, pushing glutes back while keeping spine flat and knees slightly bent.",
      "Lower torso until nearly parallel to floor.",
      "Squeeze glutes and hamstrings to return to upright stance."
    ],
    startingPosition: "Tall upright stance, hands at temples, chest proud.",
    bodyAlignment: "Keep back completely straight throughout hinge.",
    keyCues: ["Push hips backward", "Maintain flat spine", "Drive hips forward"],
    primaryMuscles: ["Erector Spinae", "Hamstrings", "Gluteus Maximus"],
    xpReward: 30,
    visualSteps: [
      { stepNumber: 1, title: "Tall Setup", description: "Feet shoulder-width, fingertips at temples.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Flat Back Hinge", description: "Hinge forward pushing hips back to 90 degrees.", diagramSvgType: "generic" }
    ]
  },

  // ==========================================
  // SHOULDERS (10 Exercises)
  // ==========================================
  {
    id: "ex_pike_pushups",
    name: "Elevated Pike Push-Ups",
    category: "Shoulders",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "10 - 12 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 50,
    equipmentRequired: "None / Box for elevation",
    instructions: [
      "From downward dog or with feet on a bench, walk hands in so hips are high in inverted V.",
      "Lower top of head diagonally forward toward floor between hands.",
      "Press through palms to drive hips back up into high pike position."
    ],
    startingPosition: "Inverted V stance with hips high over shoulders.",
    bodyAlignment: "Look toward toes, elbows tuck at 45 degrees.",
    keyCues: ["Head forward of hands", "Drive through shoulders", "Keep hips elevated"],
    primaryMuscles: ["Anterior Deltoids", "Upper Trapezius", "Triceps"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Inverted Pike", description: "Hips stacked high over shoulders in V shape.", diagramSvgType: "pushup_start" },
      { stepNumber: 2, title: "Crown Dip", description: "Lower head diagonally down to floor, then press back.", diagramSvgType: "pushup_end" }
    ]
  },
  {
    id: "ex_overhead_press",
    name: "Standing Dumbbell Overhead Press",
    category: "Shoulders",
    difficulty: "Intermediate",
    targetSets: 4,
    targetRepsOrDuration: "10 - 12 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 50,
    equipmentRequired: "Dumbbells",
    instructions: [
      "Stand with feet shoulder-width apart, holding dumbbells at shoulder level with palms facing forward.",
      "Brace core and glutes, then press dumbbells overhead until arms are extended above ears.",
      "Lower weights under control back to shoulder height."
    ],
    startingPosition: "Standing tall, dumbbells racked at front shoulder level.",
    bodyAlignment: "Do not lean spine backward excessively.",
    keyCues: ["Squeeze glutes to protect spine", "Press straight up", "Control descent"],
    primaryMuscles: ["Anterior Deltoids", "Lateral Deltoids", "Triceps", "Upper Chest"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Front Shoulder Rack", description: "Dumbbells resting at ear/shoulder level.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Overhead Lockout", description: "Press dumbbells vertically directly overhead.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_lateral_raises",
    name: "Standing Dumbbell Lateral Raises",
    category: "Shoulders",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 15,
    restPeriodSeconds: 40,
    equipmentRequired: "Dumbbells",
    instructions: [
      "Stand tall holding dumbbells at sides with palms facing inward.",
      "With slightly soft elbows, raise arms out laterally to shoulder height.",
      "Pause for a brief instant at shoulder level, then lower weights smoothly over 2 seconds."
    ],
    startingPosition: "Standing upright, weights held naturally at hips.",
    bodyAlignment: "Keep torso still; avoid swinging body weight.",
    keyCues: ["Lead with elbows", "Pour the water pitcher at top", "Soft elbows"],
    primaryMuscles: ["Lateral Deltoids (Side Shoulders)"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Hip Rest Position", description: "Dumbbells held loosely at outer thighs.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Lateral T-Pose", description: "Raise arms out laterally to 90 degrees.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_front_raises",
    name: "Alternating Dumbbell Front Raises",
    category: "Shoulders",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "12 reps per arm",
    isDuration: false,
    targetValue: 24,
    restPeriodSeconds: 40,
    equipmentRequired: "Dumbbells",
    instructions: [
      "Stand holding dumbbells resting against front thighs with overhand grip.",
      "Raise right arm forward and up until dumbbell reaches eye level.",
      "Lower under control, then raise left arm forward."
    ],
    startingPosition: "Standing upright, dumbbells resting against quads.",
    bodyAlignment: "Maintain strict tall spine without rocking hips.",
    keyCues: ["Lift to eye level", "Control eccentric lowering", "Keep core braced"],
    primaryMuscles: ["Anterior Deltoids (Front Shoulder)"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Quad Rest", description: "Palms facing thighs.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Eye Level Lift", description: "Raise one dumbbell straight out to horizontal.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_reverse_flyes",
    name: "Rear Delt Bent-Over Flyes",
    category: "Shoulders",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 15,
    restPeriodSeconds: 40,
    equipmentRequired: "Dumbbells",
    instructions: [
      "Hinge forward at hips to 45 degrees, holding dumbbells hanging down with palms facing each other.",
      "With slight elbow bend, raise arms out to sides by squeezing rear shoulder deltoids.",
      "Lower under control back to center hanging position."
    ],
    startingPosition: "Hinged forward stance, arms hanging centered under shoulders.",
    bodyAlignment: "Keep spine flat and head aligned.",
    keyCues: ["Pinch rear shoulders", "Lead with pinky fingers", "Soft elbows"],
    primaryMuscles: ["Posterior Deltoids (Rear Shoulders)", "Rhomboids"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Hinged Center Hang", description: "Dumbbells hanging under chest.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Rear Delt Squeeze", description: "Fly arms wide to horizontal line.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_arnold_press",
    name: "Rotational Arnold Shoulder Press",
    category: "Shoulders",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "10 - 12 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 50,
    equipmentRequired: "Dumbbells",
    instructions: [
      "Hold dumbbells in front of shoulders with palms facing toward your chest.",
      "As you press overhead, rotate palms outward 180 degrees so they face forward at top lockout.",
      "Reverse the rotational path slowly on the downward descent."
    ],
    startingPosition: "Dumbbells racked in front of chest, palms facing inward.",
    bodyAlignment: "Maintain strong core and erect spinal posture.",
    keyCues: ["Smooth 180 rotation", "Full lockout overhead", "Control descent"],
    primaryMuscles: ["Anterior Deltoids", "Lateral Deltoids", "Rotator Cuff", "Triceps"],
    xpReward: 45,
    visualSteps: [
      { stepNumber: 1, title: "Chest Facing Rack", description: "Palms facing chin in front of chest.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Rotated Lockout", description: "Press up while rotating palms outward 180 degrees.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_handstand_pushups",
    name: "Wall-Assisted Handstand Push-Ups",
    category: "Shoulders",
    difficulty: "Master",
    targetSets: 3,
    targetRepsOrDuration: "5 - 8 reps",
    isDuration: false,
    targetValue: 6,
    restPeriodSeconds: 90,
    equipmentRequired: "Wall",
    instructions: [
      "Kick up into a handstand with heels resting lightly against a wall, hands 6 inches from wall.",
      "Bend elbows to lower crown of head toward floor between hands under full body control.",
      "Drive through palms explosively to extend arms back to full handstand."
    ],
    startingPosition: "Full wall handstand support, body straight.",
    bodyAlignment: "Keep hollow core line; avoid deep banana lumbar arch.",
    keyCues: ["Look between hands", "Control descent", "Explosive shoulder drive"],
    primaryMuscles: ["Deltoids (All Heads)", "Triceps", "Upper Trapezius", "Core"],
    xpReward: 65,
    visualSteps: [
      { stepNumber: 1, title: "Wall Handstand", description: "Heels touching wall, body inverted vertically.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Head Touch Press", description: "Lower crown of head to floor and drive up.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_shrugs",
    name: "Heavy Dumbbell Trap Shrugs",
    category: "Shoulders",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "15 - 20 reps",
    isDuration: false,
    targetValue: 15,
    restPeriodSeconds: 30,
    equipmentRequired: "Dumbbells",
    instructions: [
      "Stand tall holding heavy dumbbells at sides with arms straight.",
      "Elevate shoulders straight up toward ears as high as possible.",
      "Hold squeeze for 2 seconds at peak elevation, then lower smoothly."
    ],
    startingPosition: "Standing upright, arms long at sides holding dumbbells.",
    bodyAlignment: "Keep neck elongated; avoid rolling shoulders forward.",
    keyCues: ["Shrug straight up to ears", "Hold 2 second squeeze", "No rolling shoulders"],
    primaryMuscles: ["Upper Trapezius", "Levator Scapulae"],
    xpReward: 30,
    visualSteps: [
      { stepNumber: 1, title: "Neutral Hang", description: "Arms straight holding dumbbells.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Peak Shrug Squeeze", description: "Elevate shoulders straight up toward ears.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_crab_reach",
    name: "Dynamic Crab Walk Shoulder Reach",
    category: "Shoulders",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "10 reps per side",
    isDuration: false,
    targetValue: 20,
    restPeriodSeconds: 40,
    equipmentRequired: "None (Bodyweight)",
    instructions: [
      "Start in a reverse quadruped crab bridge on hands and feet.",
      "Drive hips upward while reaching right hand diagonally overhead across body toward left floor.",
      "Lower hips to reset, then switch to left hand reach."
    ],
    startingPosition: "Crab position on hands and feet, chest open.",
    bodyAlignment: "Extend hips fully at peak reach.",
    keyCues: ["Drive hips up", "Reach diagonally overhead", "Open shoulder joint"],
    primaryMuscles: ["Posterior Deltoids", "Rotator Cuff", "Glutes", "Thoracic Spine"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Crab Bridge Base", description: "Hands behind hips, knees bent 90 degrees.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Overhead Diagonal Reach", description: "Push hips high and sweep hand overhead.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_cuban_press",
    name: "Rotator Cuff Cuban Press",
    category: "Shoulders",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "12 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 40,
    equipmentRequired: "Light Dumbbells / Bar",
    instructions: [
      "Stand holding light dumbbells. High row elbows to 90 degrees lateral.",
      "Rotate forearms upward 90 degrees until dumbbells are vertical above shoulders.",
      "Press dumbbells straight overhead to lockout.",
      "Reverse movement back down with control."
    ],
    startingPosition: "Standing, dumbbells hanging at front thigh.",
    bodyAlignment: "Keep elbows level with shoulders during rotation phase.",
    keyCues: ["High row first", "Rotate forearms up", "Press overhead"],
    primaryMuscles: ["Infraspinatus", "Teres Minor", "Lateral Deltoid", "Rotator Cuff"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Elbow High Row", description: "Row elbows out to 90 degree lateral stance.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Upward Rotation & Press", description: "Rotate forearms up and press vertical.", diagramSvgType: "generic" }
    ]
  },

  // ==========================================
  // ARMS (10 Exercises)
  // ==========================================
  {
    id: "ex_bicep_curls",
    name: "Dumbbell Standing Bicep Curls",
    category: "Arms",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 40,
    equipmentRequired: "Dumbbells / Resistance Bands",
    instructions: [
      "Hold weights at arm's length with palms facing forward.",
      "Keep elbows pinned to your ribcage as you curl weights toward shoulders.",
      "Squeeze biceps hard at peak contraction for 1 second.",
      "Lower weights under full control for 3 seconds back to start."
    ],
    startingPosition: "Standing upright, chest high, arms fully extended at sides.",
    bodyAlignment: "No swinging or leaning torso back to generate momentum.",
    keyCues: ["Pin elbows to ribs", "Squeeze peak bicep contraction", "Slow eccentric descent"],
    primaryMuscles: ["Biceps Brachii", "Brachialis", "Brachioradialis"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Bicep Peak Flex", description: "Elbows stationary, full contraction at top position with pinkies turned up.", diagramSvgType: "bicep_flex" }
    ]
  },
  {
    id: "ex_tricep_dips",
    name: "Elevated Bench Tricep Dips",
    category: "Arms",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 15,
    restPeriodSeconds: 40,
    equipmentRequired: "Bench / Chair",
    instructions: [
      "Sit on edge of bench, hands placed beside hips gripping bench edge.",
      "Extend legs forward with heels on floor and slide glutes off bench edge.",
      "Lower hips vertically by bending elbows to 90 degrees.",
      "Press firmly through palms to lockout triceps at top."
    ],
    startingPosition: "Seated edge stance, hands firmly planted next to glutes.",
    bodyAlignment: "Keep back close to bench edge throughout descent.",
    keyCues: ["Elbows point straight back", "Lower to 90 degrees", "Lock out triceps"],
    primaryMuscles: ["Triceps Brachii", "Anterior Deltoid"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Bench Edge Support", description: "Hands gripping bench edge, legs extended out.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Tricep Lockout", description: "Dip hips down to 90 degree elbow bend, then drive up.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_hammer_curls",
    name: "Neutral Grip Hammer Curls",
    category: "Arms",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 40,
    equipmentRequired: "Dumbbells",
    instructions: [
      "Hold dumbbells at sides with palms facing inward toward each other (neutral grip).",
      "Keep elbows pinned at sides while curling dumbbells upward.",
      "Squeeze peak forearm and outer bicep contraction at top.",
      "Lower smoothly to starting position."
    ],
    startingPosition: "Standing tall, dumbbells at thighs, neutral palms.",
    bodyAlignment: "Keep spine still; avoid swinging weights.",
    keyCues: ["Palms face each other", "Pin elbows to ribs", "Build brachialis strength"],
    primaryMuscles: ["Brachialis", "Brachioradialis (Forearm)", "Biceps Brachii"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Neutral Grip Setup", description: "Palms facing thighs like holding hammers.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Forearm Peak Curl", description: "Curl dumbbells up keeping thumbs pointed upward.", diagramSvgType: "bicep_flex" }
    ]
  },
  {
    id: "ex_overhead_tricep_ext",
    name: "Overhead Dumbbell Extension",
    category: "Arms",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 45,
    equipmentRequired: "Dumbbell",
    instructions: [
      "Stand or sit holding one heavy dumbbell vertically overhead with both hands under top plate.",
      "Lower weight behind head by bending elbows while keeping upper arms close to ears.",
      "Press dumbbell back overhead to full tricep extension."
    ],
    startingPosition: "Dumbbell locked out overhead in both hands.",
    bodyAlignment: "Brace core to keep lower back from arching.",
    keyCues: ["Elbows pointing forward", "Deep stretch behind neck", "Lockout arms"],
    primaryMuscles: ["Triceps Brachii (Long Head)"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Overhead Hold", description: "Weight held vertically overhead in diamond grip.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Deep Stretch Lowering", description: "Bend elbows to lower weight behind head.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_concentration_curls",
    name: "Seated Isolation Concentration Curls",
    category: "Arms",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "12 reps per arm",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 40,
    equipmentRequired: "Dumbbell & Chair",
    instructions: [
      "Sit on edge of chair with legs spread wide.",
      "Rest back of right tricep against inner right thigh, holding dumbbell in right hand.",
      "Curl weight smoothly up toward shoulder without moving thigh.",
      "Squeeze bicep peak hard at top, then lower under full control."
    ],
    startingPosition: "Seated, arm extended down, tricep braced against inner thigh.",
    bodyAlignment: "Thigh locks arm in place to eliminate all momentum.",
    keyCues: ["Anchor tricep against thigh", "Squeeze peak peak", "Pure bicep isolation"],
    primaryMuscles: ["Biceps Brachii (Short/Long Head)"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Thigh Anchor Setup", description: "Tricep pinned firmly against inner thigh.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Isolated Flex", description: "Curl weight straight up to shoulder.", diagramSvgType: "bicep_flex" }
    ]
  },
  {
    id: "ex_tricep_kickbacks",
    name: "Bent-Over Tricep Kickbacks",
    category: "Arms",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps per arm",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 40,
    equipmentRequired: "Dumbbells",
    instructions: [
      "Hinge at hips with flat back, pulling elbows up so upper arms are parallel to torso.",
      "Keeping upper arm frozen in place, extend lower arm backward until elbow locks out.",
      "Squeeze tricep hard at full extension for 1 second before returning to 90 degrees."
    ],
    startingPosition: "Hinged forward stance, elbows pulled high and pinned to torso.",
    bodyAlignment: "Keep upper arm horizontal and motionless throughout.",
    keyCues: ["Freeze upper arm", "Kick weight straight back", "Squeeze tricep at peak"],
    primaryMuscles: ["Triceps Brachii (Lateral & Medial Heads)"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Upper Arm Frozen", description: "Elbow tucked high at torso level.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Horizontal Lockout", description: "Extend forearm straight back to 180 degrees.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_reverse_curls",
    name: "Pronated Forearm Reverse Curls",
    category: "Arms",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 40,
    equipmentRequired: "Dumbbells / Barbell",
    instructions: [
      "Hold dumbbells or light barbell with overhand pronated grip (palms facing down).",
      "Curl weights upward while keeping wrists straight and firm.",
      "Lower slowly back to arm extension to build elite forearm and grip power."
    ],
    startingPosition: "Standing tall, overhand grip on weights resting against quad thighs.",
    bodyAlignment: "Do not curl wrists back; keep wrists neutral.",
    keyCues: ["Overhand grip", "Keep wrists stiff", "Build grip and forearms"],
    primaryMuscles: ["Brachioradialis", "Forearm Extensors", "Biceps"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Overhand Thigh Stance", description: "Palms facing backward against thighs.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Pronated Forearm Flex", description: "Curl weights up keeping knuckles facing outward.", diagramSvgType: "bicep_flex" }
    ]
  },
  {
    id: "ex_skull_crushers",
    name: "Supine Dumbbell Skull Crushers",
    category: "Arms",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "10 - 12 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 50,
    equipmentRequired: "Dumbbells & Bench / Floor",
    instructions: [
      "Lie back on floor or bench holding dumbbells directly over shoulders.",
      "Keeping upper arms vertical, bend elbows to lower dumbbells toward ears.",
      "Extend elbows to drive dumbbells back up to vertical lockout."
    ],
    startingPosition: "Supine on mat, dumbbells extended vertical over chest.",
    bodyAlignment: "Keep elbows tucked inward; do not flare elbows wide.",
    keyCues: ["Upper arms vertical", "Lower to ears", "Drive up with triceps"],
    primaryMuscles: ["Triceps Brachii (All 3 Heads)"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Vertical Arm Base", description: "Arms extended straight up at 90 degrees to floor.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Ear Drop Stretch", description: "Bend elbows lowering dumbbells to head level.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_chinup_isometric_hold",
    name: "Peak Isometric Chin-Up Hold",
    category: "Arms",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "30 seconds hold",
    isDuration: true,
    targetValue: 30,
    restPeriodSeconds: 45,
    equipmentRequired: "Pull-Up Bar",
    instructions: [
      "Jump or pull chin above bar using underhand grip.",
      "Hold chest pressed tightly against bar with biceps maximally contracted.",
      "Maintain position without letting chin drop below bar level for prescribed duration."
    ],
    startingPosition: "Top chin-up position with chin cleared above bar.",
    bodyAlignment: "Keep legs still and core tight.",
    keyCues: ["Crush bar to chest", "Maximally flex biceps", "Breathe steadily"],
    primaryMuscles: ["Biceps Brachii", "Brachialis", "Forearms", "Lats"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Peak Flex Hold", description: "Chin held firmly above bar in deep bicep contraction.", diagramSvgType: "bicep_flex" }
    ]
  },
  {
    id: "ex_diamond_tricep_pushup",
    name: "Close-Grip Cobra Push-Downs",
    category: "Arms",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 15,
    restPeriodSeconds: 40,
    equipmentRequired: "Mat",
    instructions: [
      "Lie prone on stomach with hands placed close together under lower ribcage.",
      "Press through palms to push chest and upper body up off mat using pure tricep extension.",
      "Lower under control back to prone mat position."
    ],
    startingPosition: "Prone on stomach, palms close under ribs.",
    bodyAlignment: "Hips stay grounded or lightly supported while triceps extend.",
    keyCues: ["Hands under lower ribs", "Lock out elbows", "Isolate triceps"],
    primaryMuscles: ["Triceps Brachii", "Lower Chest"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Prone Hand Setup", description: "Palms beside lower ribs.", diagramSvgType: "pushup_start" },
      { stepNumber: 2, title: "Tricep Extension Rise", description: "Press upper body up extending triceps fully.", diagramSvgType: "pushup_end" }
    ]
  },

  // ==========================================
  // LEGS (10 Exercises)
  // ==========================================
  {
    id: "ex_squats",
    name: "Bodyweight Air Squats",
    category: "Legs",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "15 - 20 reps",
    isDuration: false,
    targetValue: 20,
    restPeriodSeconds: 45,
    equipmentRequired: "None (Bodyweight)",
    instructions: [
      "Stand with feet shoulder-width apart, toes pointed slightly outward 15 degrees.",
      "Initiate by hinging at hips, pushing buttocks backward as if sitting into a chair.",
      "Lower thighs until parallel or below parallel with the floor while keeping chest high.",
      "Push through mid-foot and heels to return to tall standing stance."
    ],
    startingPosition: "Tall stance, shoulders back, eyes looking ahead, arms extended or folded across chest.",
    bodyAlignment: "Knees track over toes. Avoid knee cave-in (valgus). Keep lumbar spine neutral.",
    keyCues: ["Root big toe and heel", "Pry knees outward", "Drive hips forward at top"],
    primaryMuscles: ["Quadriceps", "Gluteus Maximus", "Hamstrings", "Core"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Hinge and Lower", description: "Initiate hip hinge, send hips back.", diagramSvgType: "squat_prep" },
      { stepNumber: 2, title: "Parallel Depth", description: "Thighs parallel to floor, spine flat.", diagramSvgType: "squat_depth" }
    ]
  },
  {
    id: "ex_lunges",
    name: "Walking Forward Lunges",
    category: "Legs",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "12 reps per leg",
    isDuration: false,
    targetValue: 24,
    restPeriodSeconds: 45,
    equipmentRequired: "None (Bodyweight)",
    instructions: [
      "Step forward with right leg, dropping hips straight down toward floor.",
      "Lower until both knees are bent at 90-degree angles. Back knee hovers 1 inch off floor.",
      "Drive through front heel to step forward into next lunge stride."
    ],
    startingPosition: "Standing tall, hands on hips or at sides.",
    bodyAlignment: "Torso upright, front knee directly above ankle, back knee pointing down.",
    keyCues: ["Step with purpose", "Keep torso vertical", "Equal weight distribution"],
    primaryMuscles: ["Quadriceps", "Hamstrings", "Gluteals", "Calves"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Lunge Stride Alignment", description: "90-degree bend in front and rear knees.", diagramSvgType: "lunge_stride" }
    ]
  },
  {
    id: "ex_bulgarian_split_squat",
    name: "Rear-Foot Elevated Split Squats",
    category: "Legs",
    difficulty: "Advanced",
    targetSets: 3,
    targetRepsOrDuration: "10 - 12 reps per leg",
    isDuration: false,
    targetValue: 20,
    restPeriodSeconds: 60,
    equipmentRequired: "Bench or Chair",
    instructions: [
      "Stand 2 feet in front of a bench, placing top of rear foot on bench behind you.",
      "Lower hips down until front thigh is parallel to floor and rear knee nears ground.",
      "Drive through front heel to return to standing position."
    ],
    startingPosition: "Unilateral standing stance, top of rear foot resting on bench.",
    bodyAlignment: "Keep front knee aligned over second toe; maintain chest height.",
    keyCues: ["Drive through front heel", "Stay balanced", "Deep glute activation"],
    primaryMuscles: ["Quadriceps", "Gluteus Maximus", "Adductor Magnus"],
    xpReward: 50,
    visualSteps: [
      { stepNumber: 1, title: "Elevated Rear Foot", description: "Foot rested on bench behind.", diagramSvgType: "lunge_stride" },
      { stepNumber: 2, title: "Deep Unilateral Dip", description: "Lower front thigh parallel to ground.", diagramSvgType: "lunge_stride" }
    ]
  },
  {
    id: "ex_romanian_deadlift",
    name: "Dumbbell Romanian Deadlifts",
    category: "Legs",
    difficulty: "Intermediate",
    targetSets: 4,
    targetRepsOrDuration: "10 - 12 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 50,
    equipmentRequired: "Dumbbells",
    instructions: [
      "Stand tall holding dumbbells at front thighs with feet hip-width apart.",
      "Hinge at hips pushing buttocks backward with slight knee bend.",
      "Lower dumbbells close down shin bone until deep hamstring stretch is felt.",
      "Squeeze glutes and drive hips forward to return to standing lockout."
    ],
    startingPosition: "Standing upright, weights held tight to quad thighs.",
    bodyAlignment: "Maintain flat spine throughout entire hinge motion.",
    keyCues: ["Drag weights down shins", "Push hips far back", "Squeeze glutes at top"],
    primaryMuscles: ["Hamstrings", "Gluteus Maximus", "Erector Spinae"],
    xpReward: 45,
    visualSteps: [
      { stepNumber: 1, title: "Standing Tall Base", description: "Weights resting on quads, spine flat.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Hamstring Stretch Hinge", description: "Lower weights down shins with hips driven back.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_glute_bridges",
    name: "Single-Leg Hip Glute Bridges",
    category: "Legs",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "12 reps per leg",
    isDuration: false,
    targetValue: 24,
    restPeriodSeconds: 40,
    equipmentRequired: "Mat",
    instructions: [
      "Lie supine on mat with knees bent and feet flat on floor close to glutes.",
      "Extend left leg straight out in air while driving right heel into floor.",
      "Push hips high up until body forms straight line from shoulders to knees.",
      "Squeeze working glute hard at top for 1 second before lowering."
    ],
    startingPosition: "Lying on back, one heel planted, opposite leg extended high.",
    bodyAlignment: "Keep pelvis level; do not let non-working hip tilt.",
    keyCues: ["Drive through planted heel", "Squeeze glute at top", "Keep hips square"],
    primaryMuscles: ["Gluteus Maximus", "Hamstrings", "Lower Back"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Supine Single Foot Plant", description: "One knee bent 90 degrees, opposite leg up.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Glute Extension Peak", description: "Drive hips up high forming a straight bridge line.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_calf_raises",
    name: "Standing Elevated Calf Raises",
    category: "Legs",
    difficulty: "Beginner",
    targetSets: 4,
    targetRepsOrDuration: "15 - 20 reps",
    isDuration: false,
    targetValue: 20,
    restPeriodSeconds: 30,
    equipmentRequired: "Step or Raised Edge",
    instructions: [
      "Stand on balls of feet on edge of step, letting heels hang off edge.",
      "Lower heels down as far as possible for deep calf stretch.",
      "Rise up high onto tip-toes, squeezing calves hard at peak elevation."
    ],
    startingPosition: "Balls of feet on step edge, heels lowered below step.",
    bodyAlignment: "Keep knees straight or slightly unlocked.",
    keyCues: ["Deep heel stretch at bottom", "Rise high on toes", "Pause 1 second at top"],
    primaryMuscles: ["Gastrocnemius", "Soleus"],
    xpReward: 30,
    visualSteps: [
      { stepNumber: 1, title: "Heel Drop Stretch", description: "Heels lowered below step line.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Tip-Toe Peak Elevation", description: "Rise up onto balls of feet.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_jump_squats",
    name: "Explosive Plyometric Jump Squats",
    category: "Legs",
    difficulty: "Advanced",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 15,
    restPeriodSeconds: 60,
    equipmentRequired: "None (Bodyweight)",
    instructions: [
      "Lower into a standard quarter-to-half air squat.",
      "Explode vertically into the air with maximum power, extending hips and ankles.",
      "Land softly on balls of feet, absorbing force directly into next squat."
    ],
    startingPosition: "Squat prep stance, arms cocked.",
    bodyAlignment: "Maintain soft landing mechanics; roll from toes to heels.",
    keyCues: ["Explode up", "Soft springy landing", "Continuous rhythm"],
    primaryMuscles: ["Quadriceps", "Gluteus Maximus", "Calves", "Fast-Twitch Fibers"],
    xpReward: 45,
    visualSteps: [
      { stepNumber: 1, title: "Squat Prep Load", description: "Lower into squat loading lower body springs.", diagramSvgType: "squat_prep" },
      { stepNumber: 2, title: "Vertical Airborne Burst", description: "Explode vertically into air with extended arms.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_sumo_squat",
    name: "Wide-Stance Sumo Squats",
    category: "Legs",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "15 - 20 reps",
    isDuration: false,
    targetValue: 15,
    restPeriodSeconds: 45,
    equipmentRequired: "None / Dumbbell",
    instructions: [
      "Stand with feet 1.5 times wider than shoulder width, toes flared out at 45 degrees.",
      "Bend knees and lower hips straight down, pushing knees outward in line with toes.",
      "Drive through heels to press back up, squeezing inner thighs and glutes."
    ],
    startingPosition: "Ultra-wide stance with flared toes.",
    bodyAlignment: "Keep torso upright; do not lean excessively forward.",
    keyCues: ["Knees out over toes", "Upright torso", "Squeeze inner thighs"],
    primaryMuscles: ["Inner Thigh Adductors", "Gluteus Maximus", "Quads"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Wide Sumo Stance", description: "Feet wide, toes turned 45 degrees outward.", diagramSvgType: "squat_prep" },
      { stepNumber: 2, title: "Deep Inner Thigh Drop", description: "Lower hips between wide knees.", diagramSvgType: "squat_depth" }
    ]
  },
  {
    id: "ex_step_ups",
    name: "High Box Dynamic Step-Ups",
    category: "Legs",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "12 reps per leg",
    isDuration: false,
    targetValue: 24,
    restPeriodSeconds: 45,
    equipmentRequired: "Bench / Sturdy Box",
    instructions: [
      "Place right foot flat on top of a knee-high bench.",
      "Drive through right heel to lift body weight up until right leg is extended.",
      "Lower left leg softly back to floor under control, then repeat."
    ],
    startingPosition: "Standing facing bench with one foot planted firmly on top.",
    bodyAlignment: "Avoid pushing off rear leg toes; drive solely with lead foot.",
    keyCues: ["Lead leg drives weight", "Stand tall on bench", "Control lowering"],
    primaryMuscles: ["Quadriceps", "Gluteus Maximus", "Hamstrings"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Bench Foot Plant", description: "Entire lead foot planted on bench top.", diagramSvgType: "lunge_stride" },
      { stepNumber: 2, title: "Top Standing Extension", description: "Drive up to full single-leg stand.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_wall_sit",
    name: "Isometric Quad Wall Sit Hold",
    category: "Legs",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "60 seconds hold",
    isDuration: true,
    targetValue: 60,
    restPeriodSeconds: 45,
    equipmentRequired: "Wall",
    instructions: [
      "Place back flat against a wall and slide down until knees are bent at 90 degrees.",
      "Thighs should be parallel to floor, with knees stacked directly above ankles.",
      "Hold rigid position while keeping back flat against wall for prescribed time."
    ],
    startingPosition: "90-degree seated angle against wall, arms off legs.",
    bodyAlignment: "Knees at 90 degrees, back flat from shoulders to lower back.",
    keyCues: ["Flat back on wall", "90 degree knee bend", "Breathe through quad burn"],
    primaryMuscles: ["Quadriceps (Isometric)", "Glutes"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "90-Degree Wall Lock", description: "Thighs parallel to ground, back flat against wall.", diagramSvgType: "squat_depth" }
    ]
  },

  // ==========================================
  // CORE (10 Exercises)
  // ==========================================
  {
    id: "ex_plank",
    name: "Forearm Core Plank",
    category: "Core",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "45 seconds",
    isDuration: true,
    targetValue: 45,
    restPeriodSeconds: 30,
    equipmentRequired: "None / Mat",
    instructions: [
      "Place forearms on the floor, elbows aligned directly under shoulders.",
      "Extend legs behind you on toes.",
      "Squeeze glutes, pull belly button inward, and tuck pelvis slightly (posterior tilt).",
      "Hold rigid position without letting hips drop or arching lower back."
    ],
    startingPosition: "Prone position on forearms and toes, elbows under shoulders.",
    bodyAlignment: "Flat line from ears through shoulders, hips, knees, and ankles.",
    keyCues: ["Pull elbows toward toes to create tension", "Breathe steadily", "Don't hold breath"],
    primaryMuscles: ["Transverse Abdominis", "Rectus Abdominis", "Obliques", "Serratus Anterior"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Isometric Hold", description: "Rigid core hold with active tension through forearms.", diagramSvgType: "plank_form" }
    ]
  },
  {
    id: "ex_crunches",
    name: "Tactical Abdominal Crunches",
    category: "Core",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "15 - 20 reps",
    isDuration: false,
    targetValue: 20,
    restPeriodSeconds: 30,
    equipmentRequired: "Mat",
    instructions: [
      "Lie on back with knees bent and feet flat on floor hip-width apart.",
      "Fingertips placed behind ears, elbows wide.",
      "Exhale and flex upper abdominals to lift shoulder blades 3 inches off floor.",
      "Inhale and lower slowly to floor without relaxing abdominal wall."
    ],
    startingPosition: "Supine knee-bent position, shoulder blades resting flat.",
    bodyAlignment: "Do not yank neck forward with hands.",
    keyCues: ["Exhale up", "Lift shoulder blades off mat", "Squeeze upper abs"],
    primaryMuscles: ["Rectus Abdominis (Upper Abs)"],
    xpReward: 30,
    visualSteps: [
      { stepNumber: 1, title: "Mat Base Setup", description: "Knees bent 90 degrees, fingertips behind ears.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Abdominal Flex", description: "Flex upper abs lifting shoulder blades off floor.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_russian_twists",
    name: "Seated Rotational Russian Twists",
    category: "Core",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "20 reps total",
    isDuration: false,
    targetValue: 20,
    restPeriodSeconds: 30,
    equipmentRequired: "Mat / Weight optional",
    instructions: [
      "Sit on floor with knees bent, leaning torso back at a 45-degree angle.",
      "Lift feet 2 inches off floor for added core engagement.",
      "Rotate torso laterally to touch floor beside right hip, then rotate smoothly to left hip."
    ],
    startingPosition: "Seated V-sit posture at 45 degree lean.",
    bodyAlignment: "Keep ribcage lifted and spine long during rotations.",
    keyCues: ["Rotate from waist", "Control twist", "Keep feet elevated"],
    primaryMuscles: ["Internal/External Obliques", "Transverse Abdominis"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "V-Sit Lean", description: "Torso inclined 45 degrees with feet levitating.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Oblique Rotation", description: "Rotate shoulders and touch hands beside hip.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_leg_raises",
    name: "Lying Straight Leg Raises",
    category: "Core",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "12 - 15 reps",
    isDuration: false,
    targetValue: 15,
    restPeriodSeconds: 40,
    equipmentRequired: "Mat",
    instructions: [
      "Lie flat on back with legs straight together and hands placed under lower glutes for pelvic support.",
      "Press lower back firmly flat into floor.",
      "Raise both legs vertically up to 90 degrees.",
      "Lower legs slowly until heels hover 2 inches off mat before raising again."
    ],
    startingPosition: "Supine with lower back pressed flush into mat.",
    bodyAlignment: "Do not allow lower back to arch off the floor as legs descend.",
    keyCues: ["Lower back flat on floor", "Control leg lowering", "Squeeze lower abs"],
    primaryMuscles: ["Rectus Abdominis (Lower Abs)", "Hip Flexors"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Lower Back Flush", description: "Press lower back firmly into floor.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "90 Degree Vertical Lift", description: "Raise legs to vertical line above hips.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_mountain_climbers",
    name: "Explosive Mountain Climbers",
    category: "Core",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "45 seconds",
    isDuration: true,
    targetValue: 45,
    restPeriodSeconds: 30,
    equipmentRequired: "None",
    instructions: [
      "Start in high plank position with shoulders stacked directly over wrists.",
      "Drive right knee rapidly into chest under core tension.",
      "Switch legs explosively, driving left knee forward in running cadence while keeping hips low."
    ],
    startingPosition: "High plank position, shoulders directly over palms.",
    bodyAlignment: "Keep hips low and level throughout high-speed driving.",
    keyCues: ["Rapid cadence", "Keep hips low", "Drive knees into chest"],
    primaryMuscles: ["Core", "Rectus Abdominis", "Hip Flexors", "Cardio"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "High Plank Stack", description: "Hands stacked directly under shoulders.", diagramSvgType: "plank_form" },
      { stepNumber: 2, title: "Knee Drive Cadence", description: "Drive knees alternately to chest in running rhythm.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_side_plank",
    name: "Side Oblique Plank Hold",
    category: "Core",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "30 seconds per side",
    isDuration: true,
    targetValue: 30,
    restPeriodSeconds: 30,
    equipmentRequired: "Mat",
    instructions: [
      "Lie on side supported on lower forearm, elbow under shoulder.",
      "Stack feet on top of each other.",
      "Drive hips off floor until body forms straight diagonal line.",
      "Hold rigid position while squeezing lower oblique waist."
    ],
    startingPosition: "Side lying on forearm, feet stacked.",
    bodyAlignment: "Head, spine, hips, and feet aligned along single lateral plane.",
    keyCues: ["Drive bottom hip high", "Squeeze oblique", "Keep neck straight"],
    primaryMuscles: ["Obliques", "Transverse Abdominis", "Gluteus Medius"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Lateral Hold Alignment", description: "Hips lifted off floor forming a high lateral beam.", diagramSvgType: "plank_form" }
    ]
  },
  {
    id: "ex_bicycle_crunches",
    name: "Cross-Body Bicycle Crunches",
    category: "Core",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "20 reps total",
    isDuration: false,
    targetValue: 20,
    restPeriodSeconds: 30,
    equipmentRequired: "Mat",
    instructions: [
      "Lie on back with hands behind head and legs lifted at tabletop angle.",
      "Rotate right shoulder to bring right elbow across to left knee while extending right leg.",
      "Switch sides fluidly, bringing left elbow to right knee in bicycle pedaling motion."
    ],
    startingPosition: "Supine tabletop position, fingertips at head.",
    bodyAlignment: "Lead twist with shoulder/torso rotation rather than pulling elbow.",
    keyCues: ["Shoulder to opposite knee", "Fully extend free leg", "Fluid rhythm"],
    primaryMuscles: ["Obliques", "Rectus Abdominis"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Rotational Twist", description: "Cross elbow to opposite knee while extending free leg.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_hollow_body_hold",
    name: "Gymnastic Hollow Body Hold",
    category: "Core",
    difficulty: "Advanced",
    targetSets: 3,
    targetRepsOrDuration: "30 seconds hold",
    isDuration: true,
    targetValue: 30,
    restPeriodSeconds: 40,
    equipmentRequired: "Mat",
    instructions: [
      "Lie flat on back with arms extended overhead and legs straight out.",
      "Press lower back flush into mat.",
      "Lift arms, head, shoulders, and legs 3 inches off floor into hollow banana curve shape.",
      "Hold position under complete deep core tension."
    ],
    startingPosition: "Supine overhead arm extension position.",
    bodyAlignment: "Lower back MUST remain glued to floor; no space under spine.",
    keyCues: ["Glue lower back to floor", "Reach long", "Hollow banana shape"],
    primaryMuscles: ["Transverse Abdominis", "Rectus Abdominis", "Quad-Core Connection"],
    xpReward: 45,
    visualSteps: [
      { stepNumber: 1, title: "Hollow Body Arc", description: "Lower back flat on floor with limbs hovered in banana arc.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_flutter_kicks",
    name: "Dynamic Lower Ab Flutter Kicks",
    category: "Core",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "45 seconds",
    isDuration: true,
    targetValue: 45,
    restPeriodSeconds: 30,
    equipmentRequired: "Mat",
    instructions: [
      "Lie on back with hands under glutes and lower back pressed into mat.",
      "Lift straight legs 6 inches off floor.",
      "Flutter legs up and down in rapid alternating scissor-like motion while maintaining core flat."
    ],
    startingPosition: "Supine, lower back anchored, legs hovered 6 inches up.",
    bodyAlignment: "Keep legs straight with pointed toes.",
    keyCues: ["Small rapid kicks", "Anchor lower back", "Brace deep core"],
    primaryMuscles: ["Lower Rectus Abdominis", "Hip Flexors"],
    xpReward: 30,
    visualSteps: [
      { stepNumber: 1, title: "Low Leg Flutter", description: "Alternate kicking legs rapidly 6 inches above floor.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_ab_wheel_rollout",
    name: "Kneeling Ab Wheel / Slide Rollout",
    category: "Core",
    difficulty: "Advanced",
    targetSets: 3,
    targetRepsOrDuration: "8 - 10 reps",
    isDuration: false,
    targetValue: 10,
    restPeriodSeconds: 60,
    equipmentRequired: "Ab Wheel or Slider Towel",
    instructions: [
      "Kneel on mat holding ab wheel or sliders directly under shoulders.",
      "Roll wheel forward, extending arms and body straight out toward floor while maintaining tucked pelvis.",
      "Contract abdominal wall fiercely to pull wheel back under chest to starting knee stance."
    ],
    startingPosition: "Kneeling stance with hands on wheel directly under chest.",
    bodyAlignment: "Do not let lower back arch down into swayback during rollout.",
    keyCues: ["Tuck pelvis", "Pull back with abs", "Do not collapse lumbar"],
    primaryMuscles: ["Rectus Abdominis", "Transverse Abdominis", "Lats", "Serratus"],
    xpReward: 50,
    visualSteps: [
      { stepNumber: 1, title: "Kneeling Setup", description: "Hands on wheel under shoulders.", diagramSvgType: "plank_form" },
      { stepNumber: 2, title: "Full Long Extension", description: "Roll wheel forward into long horizontal hover.", diagramSvgType: "generic" }
    ]
  },

  // ==========================================
  // CARDIO (10 Exercises)
  // ==========================================
  {
    id: "ex_jumping_jacks",
    name: "Explosive Jumping Jacks",
    category: "Cardio",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "60 seconds",
    isDuration: true,
    targetValue: 60,
    restPeriodSeconds: 30,
    equipmentRequired: "None",
    instructions: [
      "Stand with feet together and hands at sides.",
      "Jump feet outward laterally while raising arms overhead until palms almost touch.",
      "Jump feet back together while bringing arms back to sides rhythmically."
    ],
    startingPosition: "Standing tall, light on balls of feet.",
    bodyAlignment: "Maintain light springy foot contacts. Stay relaxed in shoulders.",
    keyCues: ["Rhythmic breathing", "Land soft on balls of feet", "Maintain pace"],
    primaryMuscles: ["Calves", "Deltoids", "Core", "Cardiovascular System"],
    xpReward: 30,
    visualSteps: [
      { stepNumber: 1, title: "Cardio Plyometric Bounce", description: "Rhythmic arm extension and leg spread.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_high_knees",
    name: "Rapid High Knee Sprints",
    category: "Cardio",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "45 seconds",
    isDuration: true,
    targetValue: 45,
    restPeriodSeconds: 30,
    equipmentRequired: "None",
    instructions: [
      "Stand tall and begin running in place.",
      "Drive knees up aggressively to hip height or higher on every stride.",
      "Pump arms rapidly in opposition to footwork."
    ],
    startingPosition: "Standing upright, ready to initiate sprint cadence.",
    bodyAlignment: "Maintain tall upright torso; do not lean backward.",
    keyCues: ["Knees up to hip height", "Fast feet", "Pump arms"],
    primaryMuscles: ["Hip Flexors", "Quadriceps", "Calves", "Cardio Endurance"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Hip Height Knee Drive", description: "Alternate driving knees up to 90 degrees.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_shadow_boxing",
    name: "Tactical Shadow Boxing",
    category: "Cardio",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "60 seconds",
    isDuration: true,
    targetValue: 60,
    restPeriodSeconds: 30,
    equipmentRequired: "None",
    instructions: [
      "Assume a athletic fighter's stance with hands up guarding face.",
      "Throw continuous sharp combination punches (jab, cross, hook, uppercut) into air.",
      "Incorporate head movement and light footwork steps throughout the round."
    ],
    startingPosition: "Fighting stance, hands up, light on feet.",
    bodyAlignment: "Rotate hips into punches for core rotation.",
    keyCues: ["Extend punches fully", "Breathe on every strike", "Stay springy"],
    primaryMuscles: ["Shoulders", "Core Rotators", "Triceps", "Cardio"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Fight Guard Stance", description: "Hands up protecting jaw, knees springy.", diagramSvgType: "generic" },
      { stepNumber: 2, title: "Rotational Punch Strike", description: "Extend punches rotating hips into strikes.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_skater_jumps",
    name: "Dynamic Lateral Skater Jumps",
    category: "Cardio",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "45 seconds",
    isDuration: true,
    targetValue: 45,
    restPeriodSeconds: 30,
    equipmentRequired: "None",
    instructions: [
      "Bound laterally to the right, landing softly on right foot while sweeping left leg behind.",
      "Immediately bound laterally back to the left, landing on left foot and sweeping right leg behind.",
      "Maintain continuous bounding flow like a speed skater."
    ],
    startingPosition: "Athletic single-leg stance ready to bound laterally.",
    bodyAlignment: "Stay low in athletic hinge to absorb landing forces.",
    keyCues: ["Bound wide", "Soft landing", "Sweep rear leg"],
    primaryMuscles: ["Gluteus Medius", "Quads", "Calves", "Lateral Agility"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Lateral Bound", description: "Leap sideways off single leg landing softly on opposite foot.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_jump_rope",
    name: "Speed Jump Rope Simulation",
    category: "Cardio",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "60 seconds",
    isDuration: true,
    targetValue: 60,
    restPeriodSeconds: 30,
    equipmentRequired: "Jump Rope (Optional)",
    instructions: [
      "Hold hands at hip level with elbows tucked, mimicking holding a speed jump rope.",
      "Bounce light and fast on the balls of your feet, making small wrist circles in time.",
      "Maintain steady, rapid footwork cadence."
    ],
    startingPosition: "Standing tall on balls of feet, elbows close.",
    bodyAlignment: "Jumps should be small (1-2 inches off floor).",
    keyCues: ["Quick wrist rotations", "Light foot contacts", "Rhythmic nasal breathing"],
    primaryMuscles: ["Calves (Gastrocnemius)", "Forearms", "Cardio System"],
    xpReward: 30,
    visualSteps: [
      { stepNumber: 1, title: "Speed Jump Cadence", description: "Light springy ankle bounces with synchronized wrist circles.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_burpees",
    name: "Full Iron Burpees",
    category: "Full Body",
    difficulty: "Advanced",
    targetSets: 3,
    targetRepsOrDuration: "10 - 12 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 60,
    equipmentRequired: "None",
    instructions: [
      "From standing, drop into a squat position and place hands on the floor.",
      "Kick feet back into high plank and immediately execute a push-up.",
      "Explosively jump feet back under hips into deep squat position.",
      "Leap vertically into the air reaching hands overhead with explosive power."
    ],
    startingPosition: "Standing upright, ready to initiate fast hip transition.",
    bodyAlignment: "Brace core when kicking back into plank so hips don't drop violently.",
    keyCues: ["Fluid cadence", "Explosive vertical leap", "Control landing"],
    primaryMuscles: ["Full Body", "Chest", "Legs", "Cardio Conditioning"],
    xpReward: 50,
    visualSteps: [
      { stepNumber: 1, title: "Multi-Phase Conditioning", description: "Seamless blend of squat, push-up plank, thrust, and jump.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_butt_kicks",
    name: "Fast Cadence Butt Kicks",
    category: "Cardio",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "45 seconds",
    isDuration: true,
    targetValue: 45,
    restPeriodSeconds: 30,
    equipmentRequired: "None",
    instructions: [
      "Run in place with slight forward torso tilt.",
      "Flex hamstrings rapidly to bring heels up to touch glutes on every step.",
      "Keep arms pumping in rhythmic opposition."
    ],
    startingPosition: "Standing tall, arms bent at 90 degrees.",
    bodyAlignment: "Keep knees pointing down toward floor during heel pulls.",
    keyCues: ["Pull heels straight to glutes", "Fast turnover", "Light feet"],
    primaryMuscles: ["Hamstrings", "Calves", "Cardio"],
    xpReward: 30,
    visualSteps: [
      { stepNumber: 1, title: "Heel-to-Glute Turnover", description: "Rapid running turnover snapping heels up to touch glutes.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_bear_crawl",
    name: "Locomotive Bear Crawl Sprints",
    category: "Cardio",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "45 seconds",
    isDuration: true,
    targetValue: 45,
    restPeriodSeconds: 40,
    equipmentRequired: "None / Mat length",
    instructions: [
      "Get on hands and knees with knees levitating 2 inches off floor under hips.",
      "Crawl forward moving opposite arm and leg simultaneously.",
      "Maintain low flat back and fast crawling speed."
    ],
    startingPosition: "Levitating quadruped bear stance, knees hovering 2 inches up.",
    bodyAlignment: "Flat spine, knees hover under hips, head neutral.",
    keyCues: ["Knees hover 2 inches", "Opposite arm & leg", "Fast crawling"],
    primaryMuscles: ["Full Body", "Core", "Shoulders", "Quads", "Cardio"],
    xpReward: 40,
    visualSteps: [
      { stepNumber: 1, title: "Levitating Bear Stance", description: "Knees hovering off ground under hips.", diagramSvgType: "plank_form" },
      { stepNumber: 2, title: "Locomotive Crawl", description: "Move opposite hand and foot in rapid forward crawl.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_tuck_jumps",
    name: "Explosive Vertical Tuck Jumps",
    category: "Cardio",
    difficulty: "Advanced",
    targetSets: 3,
    targetRepsOrDuration: "10 - 12 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 60,
    equipmentRequired: "None",
    instructions: [
      "Stand with feet hip-width apart.",
      "Dip down quickly and explode vertically into the air.",
      "Pull knees high into chest at peak height, slapping hands to knees.",
      "Absorb landing softly and immediately jump again."
    ],
    startingPosition: "Standing upright, ready to spring.",
    bodyAlignment: "Pull knees up to chest rather than bending chest down to knees.",
    keyCues: ["Explode maximum height", "Tuck knees to chest", "Soft springy landing"],
    primaryMuscles: ["Quads", "Calves", "Hip Flexors", "Explosive Cardio"],
    xpReward: 50,
    visualSteps: [
      { stepNumber: 1, title: "Peak Tuck Height", description: "Explode into air driving knees up to slap chest level.", diagramSvgType: "generic" }
    ]
  },
  {
    id: "ex_star_jumps",
    name: "Explosive Plyo Star Jumps",
    category: "Cardio",
    difficulty: "Advanced",
    targetSets: 3,
    targetRepsOrDuration: "10 - 12 reps",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 50,
    equipmentRequired: "None",
    instructions: [
      "Crouch into a tight low squat touching fingertips to toes.",
      "Explode vertically, throwing arms and legs out wide into an X star shape in mid-air.",
      "Land softly returning to tight crouched squat."
    ],
    startingPosition: "Crouched low stance, hands at feet.",
    bodyAlignment: "Fully extend limbs out into an airborne star shape.",
    keyCues: ["Crouch low", "Explode into wide star", "Soft landing"],
    primaryMuscles: ["Quads", "Glutes", "Deltoids", "Cardio System"],
    xpReward: 50,
    visualSteps: [
      { stepNumber: 1, title: "Mid-Air Star X", description: "Explode up extending limbs into airborne X shape.", diagramSvgType: "generic" }
    ]
  },

  // ==========================================
  // MOBILITY & STRETCHING (10 Exercises)
  // ==========================================
  {
    id: "ex_full_body_stretch",
    name: "Full Body Mobility & Stretching Flow",
    category: "Mobility/Stretching",
    difficulty: "Beginner",
    targetSets: 1,
    targetRepsOrDuration: "5 minutes",
    isDuration: true,
    targetValue: 300,
    restPeriodSeconds: 0,
    equipmentRequired: "Yoga Mat",
    instructions: [
      "Perform Cat-Cow spinal articulations for 60 seconds.",
      "Hold World's Greatest Stretch (Lunge with T-Spine reach) for 60 seconds per side.",
      "Transition to Child's Pose and Cobra Stretch for remaining time."
    ],
    startingPosition: "Mat quadruped position on hands and knees.",
    bodyAlignment: "Deep diaphragmatic nasal breathing, gentle passive extension.",
    keyCues: ["Relax nervous system", "Exhale into deep stretches", "No sharp pain"],
    primaryMuscles: ["Spine", "Hamstrings", "Hip Flexors", "Chest & Lats"],
    xpReward: 30,
    visualSteps: [
      { stepNumber: 1, title: "Mobility & Recovery Pose", description: "Deep spinal decompression and hip flexibility flow.", diagramSvgType: "stretching_pose" }
    ]
  },
  {
    id: "ex_cat_cow",
    name: "Cat-Cow Spinal Articulation Flow",
    category: "Mobility/Stretching",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "60 seconds",
    isDuration: true,
    targetValue: 60,
    restPeriodSeconds: 15,
    equipmentRequired: "Mat",
    instructions: [
      "Start on hands and knees (quadruped stance) with wrists under shoulders.",
      "Inhale and drop belly toward mat, lifting tailbone and chest into Cow pose.",
      "Exhale, round spine upward toward ceiling, and tuck chin into Cat pose.",
      "Flow rhythmically between poses with deep nasal breathing."
    ],
    startingPosition: "Quadruped position on mat, neutral spine.",
    bodyAlignment: "Move vertebra by vertebra sequentially.",
    keyCues: ["Inhale arch, exhale round", "Move smoothly", "Decompress spine"],
    primaryMuscles: ["Spinal Erector Muscles", "Abs", "Thoracic Spine"],
    xpReward: 25,
    visualSteps: [
      { stepNumber: 1, title: "Spinal Wave", description: "Alternating spinal flexion and extension.", diagramSvgType: "stretching_pose" }
    ]
  },
  {
    id: "ex_worlds_greatest_stretch",
    name: "World's Greatest Stretch & T-Spine Opener",
    category: "Mobility/Stretching",
    difficulty: "Intermediate",
    targetSets: 3,
    targetRepsOrDuration: "5 reps per side",
    isDuration: false,
    targetValue: 10,
    restPeriodSeconds: 30,
    equipmentRequired: "Mat",
    instructions: [
      "Step left leg forward into deep runner's lunge, placing hands on inside of left foot.",
      "Rotate left hand up toward ceiling, opening thoracic chest.",
      "Lower left elbow toward floor inside ankle.",
      "Repeat on right leg side."
    ],
    startingPosition: "Deep low lunge position with hands flat inside lead foot.",
    bodyAlignment: "Keep back leg straight and active.",
    keyCues: ["Reach elbow down", "Rotate arm up to ceiling", "Open chest"],
    primaryMuscles: ["Thoracic Spine", "Hip Flexors", "Hamstrings", "Groin"],
    xpReward: 35,
    visualSteps: [
      { stepNumber: 1, title: "Low Lunge Hand Plant", description: "Hands flat inside front foot in deep lunge.", diagramSvgType: "lunge_stride" },
      { stepNumber: 2, title: "Thoracic Reach", description: "Rotate top arm high to ceiling opening chest.", diagramSvgType: "stretching_pose" }
    ]
  },
  {
    id: "ex_pigeon_pose",
    name: "Deep Pigeon Pose Hip Opener",
    category: "Mobility/Stretching",
    difficulty: "Intermediate",
    targetSets: 2,
    targetRepsOrDuration: "60 seconds per leg",
    isDuration: true,
    targetValue: 60,
    restPeriodSeconds: 15,
    equipmentRequired: "Mat",
    instructions: [
      "From all fours, bring right knee forward behind right wrist, shin angled across mat.",
      "Extend left leg long behind you with top of foot on mat.",
      "Lower hips down toward floor and walk hands forward to rest on forearms.",
      "Breathe deeply into outer hip glute stretch for prescribed time."
    ],
    startingPosition: "Right shin angled across mat, left leg long behind.",
    bodyAlignment: "Keep hips square to front of mat.",
    keyCues: ["Square hips", "Exhale deep into stretch", "Relax upper body"],
    primaryMuscles: ["Gluteus Medius/Maximus", "Piriformis", "Hip Flexors"],
    xpReward: 30,
    visualSteps: [
      { stepNumber: 1, title: "Prone Hip Sink", description: "Forward shin angled, back leg long, hips sinking.", diagramSvgType: "stretching_pose" }
    ]
  },
  {
    id: "ex_cobra_stretch",
    name: "Prone Cobra Abdominal Extension",
    category: "Mobility/Stretching",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "45 seconds hold",
    isDuration: true,
    targetValue: 45,
    restPeriodSeconds: 15,
    equipmentRequired: "Mat",
    instructions: [
      "Lie face down on mat with palms planted under shoulders.",
      "Press through palms to gently lift chest and upper torso off floor while keeping hips grounded.",
      "Gaze slightly upward to stretch abdominal wall and open chest."
    ],
    startingPosition: "Prone face down position, palms under shoulders.",
    bodyAlignment: "Keep shoulders drawn down away from ears.",
    keyCues: ["Ground hips", "Shoulders down", "Breathe into abdomen"],
    primaryMuscles: ["Rectus Abdominis", "Chest", "Anterior Neck"],
    xpReward: 25,
    visualSteps: [
      { stepNumber: 1, title: "Chest Lift Extension", description: "Press up through palms gently arching thoracic spine.", diagramSvgType: "stretching_pose" }
    ]
  },
  {
    id: "ex_childs_pose",
    name: "Decompressing Child's Pose",
    category: "Mobility/Stretching",
    difficulty: "Beginner",
    targetSets: 2,
    targetRepsOrDuration: "60 seconds hold",
    isDuration: true,
    targetValue: 60,
    restPeriodSeconds: 15,
    equipmentRequired: "Mat",
    instructions: [
      "Kneel on mat with big toes touching and knees wide.",
      "Sit hips back onto heels while folding torso forward, extending arms long on mat.",
      "Rest forehead on floor and breathe deeply to decompress spine and lats."
    ],
    startingPosition: "Kneeling wide stance, sitting back on heels.",
    bodyAlignment: "Allow spine to elongate passively.",
    keyCues: ["Hels touch glutes", "Reach arms long", "Exhale fully"],
    primaryMuscles: ["Latissimus Dorsi", "Lower Back", "Glutes", "Ankles"],
    xpReward: 25,
    visualSteps: [
      { stepNumber: 1, title: "Forehead Rest Long Reach", description: "Hips back on heels, forehead resting on mat.", diagramSvgType: "stretching_pose" }
    ]
  },
  {
    id: "ex_thoracic_rotations",
    name: "Side-Lying Thoracic Windmills",
    category: "Mobility/Stretching",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "8 reps per side",
    isDuration: false,
    targetValue: 16,
    restPeriodSeconds: 20,
    equipmentRequired: "Mat",
    instructions: [
      "Lie on right side with knees bent at 90 degrees stacked on floor, arms extended forward together.",
      "Sweep top left arm in large overhead circle along floor, rotating chest open to left side.",
      "Return arm in circular arc back to starting palm touch."
    ],
    startingPosition: "Side-lying 90-degree leg stack, palms touching in front.",
    bodyAlignment: "Keep stacked knees pinned together on floor.",
    keyCues: ["Pin knees to floor", "Trace wide arm circle", "Follow hand with eyes"],
    primaryMuscles: ["Thoracic Spine", "Pectorals", "Shoulder Capsule"],
    xpReward: 30,
    visualSteps: [
      { stepNumber: 1, title: "Side Stacked Base", description: "Knees stacked on side, arms forward.", diagramSvgType: "stretching_pose" },
      { stepNumber: 2, title: "Wide Arc Open", description: "Rotate top arm 180 degrees touching floor behind.", diagramSvgType: "stretching_pose" }
    ]
  },
  {
    id: "ex_hamstring_scoops",
    name: "Dynamic Hamstring Sweeps",
    category: "Mobility/Stretching",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "12 reps total",
    isDuration: false,
    targetValue: 12,
    restPeriodSeconds: 20,
    equipmentRequired: "None",
    instructions: [
      "Step right heel forward with toes pointed up and heel grounded, left knee slightly bent.",
      "Hinge forward at hips and sweep arms down toward right ankle in scooping motion.",
      "Stand tall, step left foot forward, and repeat sweep on left leg."
    ],
    startingPosition: "Standing erect ready to step heel forward.",
    bodyAlignment: "Keep target front leg straight with flexed ankle.",
    keyCues: ["Flex toes up", "Hinge and scoop arms", "Feel dynamic hamstring stretch"],
    primaryMuscles: ["Hamstrings", "Calves", "Lower Back"],
    xpReward: 25,
    visualSteps: [
      { stepNumber: 1, title: "Heel Plant Hinge", description: "Front heel down, flexed toes, scoop hands down shin.", diagramSvgType: "stretching_pose" }
    ]
  },
  {
    id: "ex_doorway_chest_stretch",
    name: "Corner Doorway Pectoral Opener",
    category: "Mobility/Stretching",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "45 seconds hold",
    isDuration: true,
    targetValue: 45,
    restPeriodSeconds: 15,
    equipmentRequired: "Doorway / Wall Frame",
    instructions: [
      "Stand in doorway with forearms rested vertically against door frame, elbows at 90 degrees.",
      "Step one foot forward through doorway until stretch is felt across chest and shoulders.",
      "Hold stance while taking smooth deep breaths."
    ],
    startingPosition: "Forearms braced on doorway frame at 90-degree angle.",
    bodyAlignment: "Keep spine tall; do not arch lower back excessively.",
    keyCues: ["Lean through doorway", "Breathe into chest", "Shoulders relaxed"],
    primaryMuscles: ["Pectoralis Major & Minor", "Anterior Deltoid"],
    xpReward: 25,
    visualSteps: [
      { stepNumber: 1, title: "Doorway Arm Brace", description: "Forearms placed on frame, lean body weight forward.", diagramSvgType: "stretching_pose" }
    ]
  },
  {
    id: "ex_butterfly_stretch",
    name: "Seated Butterfly Hip & Adductor Stretch",
    category: "Mobility/Stretching",
    difficulty: "Beginner",
    targetSets: 3,
    targetRepsOrDuration: "60 seconds hold",
    isDuration: true,
    targetValue: 60,
    restPeriodSeconds: 15,
    equipmentRequired: "Mat",
    instructions: [
      "Sit tall on floor, bringing soles of feet together and letting knees fall open wide.",
      "Hold ankles with hands and gently press knees toward floor using leg adductors.",
      "Hinge slightly forward from hips with long spine to deepen groin stretch."
    ],
    startingPosition: "Seated with soles of feet pressed together.",
    bodyAlignment: "Sit tall on sit bones; avoid rounding upper back.",
    keyCues: ["Soles of feet together", "Long erect spine", "Gently lower knees"],
    primaryMuscles: ["Groin Adductors", "Hip Flexors", "Lower Back"],
    xpReward: 25,
    visualSteps: [
      { stepNumber: 1, title: "Seated Butterfly Pose", description: "Soles of feet together, knees opened wide.", diagramSvgType: "stretching_pose" }
    ]
  }
];

// Catalog of 140+ Achievements across all prompt-defined categories
export const MASTER_ACHIEVEMENTS_CATALOG: Achievement[] = [
  // ==========================================
  // MYTHIC & TITAN PRESTIGE ACHIEVEMENTS
  // ==========================================
  { id: "ach_lvl_50_titan", title: "Level 50 Titan", description: "Reach Player Level 50.", category: "LEVEL ACHIEVEMENTS", iconName: "Crown", badgeStyle: "mythic", reqType: "level", reqValue: 50, progress: 0, maxProgress: 50, unlocked: false, xpReward: 500, isMythic: true },
  { id: "ach_lvl_100_immortal", title: "Level 100 Immortal", description: "Reach Player Level 100.", category: "LEVEL ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "mythic", reqType: "level", reqValue: 100, progress: 0, maxProgress: 100, unlocked: false, xpReward: 1500, isMythic: true },
  { id: "ach_rnk_s_sovereign", title: "S-Rank Sovereign", description: "Ascend to S-Rank Prestige.", category: "RANK ACHIEVEMENTS", iconName: "Zap", badgeStyle: "mythic", reqType: "rank", reqValue: "S", progress: 0, maxProgress: 1, unlocked: false, xpReward: 2000, isMythic: true },
  { id: "ach_str_30_iron_will", title: "Iron Will", description: "Maintain an uninterrupted 30-Day Activity Streak.", category: "STREAK ACHIEVEMENTS", iconName: "Flame", badgeStyle: "mythic", reqType: "streak_days", reqValue: 30, progress: 0, maxProgress: 30, unlocked: false, xpReward: 300, isMythic: true },
  { id: "ach_str_100_centurion", title: "Centurion Discipline", description: "Maintain an uninterrupted 100-Day Activity Streak.", category: "STREAK ACHIEVEMENTS", iconName: "Award", badgeStyle: "mythic", reqType: "streak_days", reqValue: 100, progress: 0, maxProgress: 100, unlocked: false, xpReward: 1000, isMythic: true },
  { id: "ach_str_365_unstoppable", title: "Unstoppable Force", description: "Achieve a 365-Day Activity Streak.", category: "STREAK ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "mythic", reqType: "streak_days", reqValue: 365, progress: 0, maxProgress: 365, unlocked: false, xpReward: 5000, isMythic: true },
  { id: "ach_wo_100_century_club", title: "Century Club", description: "Complete 100 total workouts.", category: "WORKOUT ACHIEVEMENTS", iconName: "Medal", badgeStyle: "mythic", reqType: "workout_count", reqValue: 100, progress: 0, maxProgress: 100, unlocked: false, xpReward: 500, isMythic: true },
  { id: "ach_wo_500_veteran", title: "500 Workout Veteran", description: "Log 500 completed training sessions.", category: "WORKOUT ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "mythic", reqType: "workout_count", reqValue: 500, progress: 0, maxProgress: 500, unlocked: false, xpReward: 1500, isMythic: true },
  { id: "ach_wo_10k_reps", title: "Iron Legion", description: "Execute 10,000 total reps across all exercises.", category: "WORKOUT ACHIEVEMENTS", iconName: "Dumbbell", badgeStyle: "mythic", reqType: "total_reps", reqValue: 10000, progress: 0, maxProgress: 10000, unlocked: false, xpReward: 2000, isMythic: true },
  { id: "ach_qst_100_overlord", title: "Quest Overlord", description: "Complete 100 Daily Quests.", category: "QUEST ACHIEVEMENTS", iconName: "CheckCircle2", badgeStyle: "mythic", reqType: "quest_count", reqValue: 100, progress: 0, maxProgress: 100, unlocked: false, xpReward: 400, isMythic: true },
  { id: "ach_qst_500_grandmaster", title: "Grand Master of Quests", description: "Complete 500 Daily Quests.", category: "QUEST ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "mythic", reqType: "quest_count", reqValue: 500, progress: 0, maxProgress: 500, unlocked: false, xpReward: 1200, isMythic: true },
  { id: "ach_h2o_100k_ml", title: "Hydration Legend", description: "Log 100,000 ML of total water intake.", category: "HYDRATION ACHIEVEMENTS", iconName: "Droplets", badgeStyle: "mythic", reqType: "water_ml", reqValue: 100000, progress: 0, maxProgress: 100000, unlocked: false, xpReward: 600, isMythic: true },

  // ==========================================
  // LEVEL ACHIEVEMENTS (15 Tiered Milestones)
  // ==========================================
  { id: "ach_lvl_2", title: "FIRST STEP WARRIOR", description: "Reach Player Level 2.", category: "LEVEL ACHIEVEMENTS", iconName: "Shield", badgeStyle: "bronze", reqType: "level", reqValue: 2, progress: 0, maxProgress: 2, unlocked: false, xpReward: 50 },
  { id: "ach_lvl_3", title: "NOVICE ASCENDANT", description: "Reach Player Level 3.", category: "LEVEL ACHIEVEMENTS", iconName: "Shield", badgeStyle: "bronze", reqType: "level", reqValue: 3, progress: 0, maxProgress: 3, unlocked: false, xpReward: 50 },
  { id: "ach_lvl_5", title: "EMERGING ATHLETE", description: "Reach Player Level 5.", category: "LEVEL ACHIEVEMENTS", iconName: "ShieldCheck", badgeStyle: "silver", reqType: "level", reqValue: 5, progress: 0, maxProgress: 5, unlocked: false, xpReward: 100 },
  { id: "ach_lvl_8", title: "DEDICATED STRIKER", description: "Reach Player Level 8.", category: "LEVEL ACHIEVEMENTS", iconName: "ShieldCheck", badgeStyle: "silver", reqType: "level", reqValue: 8, progress: 0, maxProgress: 8, unlocked: false, xpReward: 100 },
  { id: "ach_lvl_10", title: "XERON TITAN", description: "Reach Player Level 10.", category: "LEVEL ACHIEVEMENTS", iconName: "Award", badgeStyle: "gold", reqType: "level", reqValue: 10, progress: 0, maxProgress: 10, unlocked: false, xpReward: 200 },
  { id: "ach_lvl_15", title: "CENTRAL COMMANDER", description: "Reach Player Level 15.", category: "LEVEL ACHIEVEMENTS", iconName: "Award", badgeStyle: "gold", reqType: "level", reqValue: 15, progress: 0, maxProgress: 15, unlocked: false, xpReward: 250 },
  { id: "ach_lvl_20", title: "UNSTOPPABLE FORCE", description: "Reach Player Level 20.", category: "LEVEL ACHIEVEMENTS", iconName: "Flame", badgeStyle: "crimson", reqType: "level", reqValue: 20, progress: 0, maxProgress: 20, unlocked: false, xpReward: 300 },
  { id: "ach_lvl_25", title: "APEX CONQUEROR", description: "Reach Player Level 25.", category: "LEVEL ACHIEVEMENTS", iconName: "Flame", badgeStyle: "crimson", reqType: "level", reqValue: 25, progress: 0, maxProgress: 25, unlocked: false, xpReward: 400 },
  { id: "ach_lvl_30", title: "ELITE BERSERKER", description: "Reach Player Level 30.", category: "LEVEL ACHIEVEMENTS", iconName: "Zap", badgeStyle: "crimson", reqType: "level", reqValue: 30, progress: 0, maxProgress: 30, unlocked: false, xpReward: 500 },
  { id: "ach_lvl_40", title: "WARLORD SUPREME", description: "Reach Player Level 40.", category: "LEVEL ACHIEVEMENTS", iconName: "Zap", badgeStyle: "crimson", reqType: "level", reqValue: 40, progress: 0, maxProgress: 40, unlocked: false, xpReward: 600 },
  { id: "ach_lvl_50", title: "MYTHIC DOMINATOR", description: "Reach Player Level 50.", category: "LEVEL ACHIEVEMENTS", iconName: "Crown", badgeStyle: "ascended", reqType: "level", reqValue: 50, progress: 0, maxProgress: 50, unlocked: false, xpReward: 800 },
  { id: "ach_lvl_75", title: "SUPREME LEGEND", description: "Reach Player Level 75.", category: "LEVEL ACHIEVEMENTS", iconName: "Crown", badgeStyle: "ascended", reqType: "level", reqValue: 75, progress: 0, maxProgress: 75, unlocked: false, xpReward: 1000 },
  { id: "ach_lvl_100", title: "IMMORTAL XERON", description: "Reach Player Level 100.", category: "LEVEL ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "level", reqValue: 100, progress: 0, maxProgress: 100, unlocked: false, xpReward: 1500 },
  { id: "ach_lvl_150", title: "COSMIC OVERLORD", description: "Reach Player Level 150.", category: "LEVEL ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "level", reqValue: 150, progress: 0, maxProgress: 150, unlocked: false, xpReward: 2000 },
  { id: "ach_lvl_200", title: "ETERNAL ASCENDED", description: "Reach Player Level 200.", category: "LEVEL ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "level", reqValue: 200, progress: 0, maxProgress: 200, unlocked: false, xpReward: 3000 },

  // ==========================================
  // RANK ACHIEVEMENTS (15 Tiered Milestones)
  // ==========================================
  { id: "ach_rnk_e", title: "E-RANK NOVICE", description: "Attain E Rank novice status.", category: "RANK ACHIEVEMENTS", iconName: "TrendingUp", badgeStyle: "bronze", reqType: "rank", reqValue: "E", progress: 0, maxProgress: 1, unlocked: false, xpReward: 50 },
  { id: "ach_rnk_d", title: "D-RANK INITIATE", description: "Attain D Rank prestige.", category: "RANK ACHIEVEMENTS", iconName: "TrendingUp", badgeStyle: "bronze", reqType: "rank", reqValue: "D", progress: 0, maxProgress: 1, unlocked: false, xpReward: 100 },
  { id: "ach_rnk_bronze", title: "BRONZE ATHLETE", description: "Ascend past initial novice status.", category: "RANK ACHIEVEMENTS", iconName: "Shield", badgeStyle: "bronze", reqType: "rank", reqValue: "D", progress: 0, maxProgress: 1, unlocked: false, xpReward: 100 },
  { id: "ach_rnk_c", title: "C-RANK WARRIOR", description: "Attain C Rank prestige.", category: "RANK ACHIEVEMENTS", iconName: "Sword", badgeStyle: "silver", reqType: "rank", reqValue: "C", progress: 0, maxProgress: 1, unlocked: false, xpReward: 200 },
  { id: "ach_rnk_silver", title: "SILVER VETERAN", description: "Achieve Silver tier competitive standing.", category: "RANK ACHIEVEMENTS", iconName: "Sword", badgeStyle: "silver", reqType: "rank", reqValue: "C", progress: 0, maxProgress: 1, unlocked: false, xpReward: 200 },
  { id: "ach_rnk_b", title: "B-RANK VETERAN", description: "Attain B Rank prestige.", category: "RANK ACHIEVEMENTS", iconName: "Target", badgeStyle: "gold", reqType: "rank", reqValue: "B", progress: 0, maxProgress: 1, unlocked: false, xpReward: 300 },
  { id: "ach_rnk_gold", title: "GOLD CHAMPION", description: "Achieve Gold tier competitive standing.", category: "RANK ACHIEVEMENTS", iconName: "Target", badgeStyle: "gold", reqType: "rank", reqValue: "B", progress: 0, maxProgress: 1, unlocked: false, xpReward: 300 },
  { id: "ach_rnk_a", title: "A-RANK CHAMPION", description: "Attain A Rank prestige.", category: "RANK ACHIEVEMENTS", iconName: "Trophy", badgeStyle: "crimson", reqType: "rank", reqValue: "A", progress: 0, maxProgress: 1, unlocked: false, xpReward: 500 },
  { id: "ach_rnk_platinum", title: "PLATINUM OVERLORD", description: "Achieve Platinum tier competitive standing.", category: "RANK ACHIEVEMENTS", iconName: "Trophy", badgeStyle: "crimson", reqType: "rank", reqValue: "A", progress: 0, maxProgress: 1, unlocked: false, xpReward: 500 },
  { id: "ach_rnk_s", title: "S-RANK OVERLORD", description: "Attain S Rank prestige.", category: "RANK ACHIEVEMENTS", iconName: "Zap", badgeStyle: "crimson", reqType: "rank", reqValue: "S", progress: 0, maxProgress: 1, unlocked: false, xpReward: 750 },
  { id: "ach_rnk_diamond", title: "DIAMOND LEGEND", description: "Achieve Diamond tier competitive standing.", category: "RANK ACHIEVEMENTS", iconName: "Zap", badgeStyle: "crimson", reqType: "rank", reqValue: "S", progress: 0, maxProgress: 1, unlocked: false, xpReward: 750 },
  { id: "ach_rnk_ss", title: "SS-RANK TITAN", description: "Attain SS Rank prestige.", category: "RANK ACHIEVEMENTS", iconName: "Flame", badgeStyle: "ascended", reqType: "rank", reqValue: "SS", progress: 0, maxProgress: 1, unlocked: false, xpReward: 1000 },
  { id: "ach_rnk_apex", title: "APEX LEGEND", description: "Achieve Apex Legend competitive status.", category: "RANK ACHIEVEMENTS", iconName: "Flame", badgeStyle: "ascended", reqType: "rank", reqValue: "SS", progress: 0, maxProgress: 1, unlocked: false, xpReward: 1500 },
  { id: "ach_rnk_ascended", title: "ASCENDED GOD", description: "Reach the ultimate ASCENDED Rank.", category: "RANK ACHIEVEMENTS", iconName: "Crown", badgeStyle: "ascended", reqType: "rank", reqValue: "ASCENDED", progress: 0, maxProgress: 1, unlocked: false, xpReward: 2000 },
  { id: "ach_rnk_god", title: "GOD OF WAR", description: "Master all rank ascension tiers.", category: "RANK ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "rank", reqValue: "ASCENDED", progress: 0, maxProgress: 1, unlocked: false, xpReward: 3000 },

  // ==========================================
  // WORKOUT VOLUME (15 Tiered Milestones)
  // ==========================================
  { id: "ach_wo_1", title: "FIRST BLOOD", description: "Complete your 1st workout session.", category: "WORKOUT ACHIEVEMENTS", iconName: "Activity", badgeStyle: "bronze", reqType: "workout_count", reqValue: 1, progress: 0, maxProgress: 1, unlocked: false, xpReward: 50 },
  { id: "ach_wo_3", title: "WARMUP COMPLETED", description: "Complete 3 workout sessions.", category: "WORKOUT ACHIEVEMENTS", iconName: "Activity", badgeStyle: "bronze", reqType: "workout_count", reqValue: 3, progress: 0, maxProgress: 3, unlocked: false, xpReward: 50 },
  { id: "ach_wo_5", title: "IRON INITIATE", description: "Complete 5 workout sessions.", category: "WORKOUT ACHIEVEMENTS", iconName: "Dumbbell", badgeStyle: "bronze", reqType: "workout_count", reqValue: 5, progress: 0, maxProgress: 5, unlocked: false, xpReward: 100 },
  { id: "ach_wo_10", title: "IRON WILL", description: "Complete 10 workout sessions.", category: "WORKOUT ACHIEVEMENTS", iconName: "Dumbbell", badgeStyle: "silver", reqType: "workout_count", reqValue: 10, progress: 0, maxProgress: 10, unlocked: false, xpReward: 150 },
  { id: "ach_wo_15", title: "REPETITION KING", description: "Complete 15 workout sessions.", category: "WORKOUT ACHIEVEMENTS", iconName: "Dumbbell", badgeStyle: "silver", reqType: "workout_count", reqValue: 15, progress: 0, maxProgress: 15, unlocked: false, xpReward: 200 },
  { id: "ach_wo_25", title: "PULSE MASTER", description: "Complete 25 workout sessions.", category: "WORKOUT ACHIEVEMENTS", iconName: "HeartPulse", badgeStyle: "silver", reqType: "workout_count", reqValue: 25, progress: 0, maxProgress: 25, unlocked: false, xpReward: 250 },
  { id: "ach_wo_35", title: "HYPERTROPHY WARRIOR", description: "Complete 35 workout sessions.", category: "WORKOUT ACHIEVEMENTS", iconName: "HeartPulse", badgeStyle: "gold", reqType: "workout_count", reqValue: 35, progress: 0, maxProgress: 35, unlocked: false, xpReward: 300 },
  { id: "ach_wo_50", title: "GYM COMMANDER", description: "Complete 50 workout sessions.", category: "WORKOUT ACHIEVEMENTS", iconName: "Award", badgeStyle: "gold", reqType: "workout_count", reqValue: 50, progress: 0, maxProgress: 50, unlocked: false, xpReward: 400 },
  { id: "ach_wo_75", title: "HEAVY METAL ATHLETE", description: "Complete 75 workout sessions.", category: "WORKOUT ACHIEVEMENTS", iconName: "Award", badgeStyle: "gold", reqType: "workout_count", reqValue: 75, progress: 0, maxProgress: 75, unlocked: false, xpReward: 500 },
  { id: "ach_wo_100", title: "CENTURION", description: "Complete 100 workout sessions.", category: "WORKOUT ACHIEVEMENTS", iconName: "Medal", badgeStyle: "crimson", reqType: "workout_count", reqValue: 100, progress: 0, maxProgress: 100, unlocked: false, xpReward: 600 },
  { id: "ach_wo_150", title: "ENDURANCE OVERLORD", description: "Complete 150 workout sessions.", category: "WORKOUT ACHIEVEMENTS", iconName: "Medal", badgeStyle: "crimson", reqType: "workout_count", reqValue: 150, progress: 0, maxProgress: 150, unlocked: false, xpReward: 800 },
  { id: "ach_wo_200", title: "IRON MONSTER", description: "Complete 200 workout sessions.", category: "WORKOUT ACHIEVEMENTS", iconName: "Flame", badgeStyle: "crimson", reqType: "workout_count", reqValue: 200, progress: 0, maxProgress: 200, unlocked: false, xpReward: 1000 },
  { id: "ach_wo_250", title: "LEGENDBORN", description: "Complete 250 workout sessions.", category: "WORKOUT ACHIEVEMENTS", iconName: "Flame", badgeStyle: "ascended", reqType: "workout_count", reqValue: 250, progress: 0, maxProgress: 250, unlocked: false, xpReward: 1200 },
  { id: "ach_wo_350", title: "OLYMPIC TITAN", description: "Complete 350 workout sessions.", category: "WORKOUT ACHIEVEMENTS", iconName: "Crown", badgeStyle: "ascended", reqType: "workout_count", reqValue: 350, progress: 0, maxProgress: 350, unlocked: false, xpReward: 1500 },
  { id: "ach_wo_500", title: "GOD OF IRON", description: "Complete 500 workout sessions.", category: "WORKOUT ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "workout_count", reqValue: 500, progress: 0, maxProgress: 500, unlocked: false, xpReward: 2500 },

  // ==========================================
  // DAILY QUESTS (15 Tiered Milestones)
  // ==========================================
  { id: "ach_qst_1", title: "QUESTHUNTER", description: "Complete your 1st Daily Quest item.", category: "QUEST ACHIEVEMENTS", iconName: "CheckSquare", badgeStyle: "bronze", reqType: "quest_count", reqValue: 1, progress: 0, maxProgress: 1, unlocked: false, xpReward: 50 },
  { id: "ach_qst_5", title: "TACTICAL NOVICE", description: "Complete 5 Daily Quest items.", category: "QUEST ACHIEVEMENTS", iconName: "CheckSquare", badgeStyle: "bronze", reqType: "quest_count", reqValue: 5, progress: 0, maxProgress: 5, unlocked: false, xpReward: 50 },
  { id: "ach_qst_10", title: "QUEST VETERAN", description: "Complete 10 Daily Quest items.", category: "QUEST ACHIEVEMENTS", iconName: "ListChecks", badgeStyle: "silver", reqType: "quest_count", reqValue: 10, progress: 0, maxProgress: 10, unlocked: false, xpReward: 100 },
  { id: "ach_qst_20", title: "DAILY GRINDER", description: "Complete 20 Daily Quest items.", category: "QUEST ACHIEVEMENTS", iconName: "ListChecks", badgeStyle: "silver", reqType: "quest_count", reqValue: 20, progress: 0, maxProgress: 20, unlocked: false, xpReward: 150 },
  { id: "ach_qst_35", title: "DUTY BOUND", description: "Complete 35 Daily Quest items.", category: "QUEST ACHIEVEMENTS", iconName: "ShieldCheck", badgeStyle: "silver", reqType: "quest_count", reqValue: 35, progress: 0, maxProgress: 35, unlocked: false, xpReward: 200 },
  { id: "ach_qst_50", title: "TACTICAL EXECUTOR", description: "Complete 50 Daily Quest items.", category: "QUEST ACHIEVEMENTS", iconName: "ShieldCheck", badgeStyle: "gold", reqType: "quest_count", reqValue: 50, progress: 0, maxProgress: 50, unlocked: false, xpReward: 300 },
  { id: "ach_qst_75", title: "QUEST COMMANDER", description: "Complete 75 Daily Quest items.", category: "QUEST ACHIEVEMENTS", iconName: "ShieldCheck", badgeStyle: "gold", reqType: "quest_count", reqValue: 75, progress: 0, maxProgress: 75, unlocked: false, xpReward: 400 },
  { id: "ach_qst_100", title: "QUEST MASTER", description: "Complete 100 Daily Quest items.", category: "QUEST ACHIEVEMENTS", iconName: "CheckCircle2", badgeStyle: "crimson", reqType: "quest_count", reqValue: 100, progress: 0, maxProgress: 100, unlocked: false, xpReward: 500 },
  { id: "ach_qst_150", title: "MISSION SPECIALIST", description: "Complete 150 Daily Quest items.", category: "QUEST ACHIEVEMENTS", iconName: "CheckCircle2", badgeStyle: "crimson", reqType: "quest_count", reqValue: 150, progress: 0, maxProgress: 150, unlocked: false, xpReward: 600 },
  { id: "ach_qst_200", title: "QUEST WARLORD", description: "Complete 200 Daily Quest items.", category: "QUEST ACHIEVEMENTS", iconName: "Crown", badgeStyle: "crimson", reqType: "quest_count", reqValue: 200, progress: 0, maxProgress: 200, unlocked: false, xpReward: 800 },
  { id: "ach_qst_250", title: "QUEST LEGEND", description: "Complete 250 Daily Quest items.", category: "QUEST ACHIEVEMENTS", iconName: "Crown", badgeStyle: "ascended", reqType: "quest_count", reqValue: 250, progress: 0, maxProgress: 250, unlocked: false, xpReward: 1000 },
  { id: "ach_qst_350", title: "MISSION IMPOSSIBLE", description: "Complete 350 Daily Quest items.", category: "QUEST ACHIEVEMENTS", iconName: "Crown", badgeStyle: "ascended", reqType: "quest_count", reqValue: 350, progress: 0, maxProgress: 350, unlocked: false, xpReward: 1200 },
  { id: "ach_qst_500", title: "GRAND QUEST MASTER", description: "Complete 500 Daily Quest items.", category: "QUEST ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "quest_count", reqValue: 500, progress: 0, maxProgress: 500, unlocked: false, xpReward: 2000 },
  { id: "ach_qst_750", title: "ETERNAL EXECUTOR", description: "Complete 750 Daily Quest items.", category: "QUEST ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "quest_count", reqValue: 750, progress: 0, maxProgress: 750, unlocked: false, xpReward: 3000 },
  { id: "ach_qst_1000", title: "OMNIPRESENT QUEST GOD", description: "Complete 1,000 Daily Quest items.", category: "QUEST ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "quest_count", reqValue: 1000, progress: 0, maxProgress: 1000, unlocked: false, xpReward: 5000 },

  // ==========================================
  // STREAK MASTERY (15 Tiered Milestones)
  // ==========================================
  { id: "ach_str_1", title: "FIRST IGNITION", description: "Maintain a 1-day active streak.", category: "STREAK ACHIEVEMENTS", iconName: "Zap", badgeStyle: "bronze", reqType: "streak_days", reqValue: 1, progress: 0, maxProgress: 1, unlocked: false, xpReward: 50 },
  { id: "ach_str_3", title: "SPARK OF DISCIPLINE", description: "Maintain a 3-day active streak.", category: "STREAK ACHIEVEMENTS", iconName: "Zap", badgeStyle: "bronze", reqType: "streak_days", reqValue: 3, progress: 0, maxProgress: 3, unlocked: false, xpReward: 50 },
  { id: "ach_str_5", title: "CONSISTENCY INITIATE", description: "Maintain a 5-day active streak.", category: "STREAK ACHIEVEMENTS", iconName: "Flame", badgeStyle: "silver", reqType: "streak_days", reqValue: 5, progress: 0, maxProgress: 5, unlocked: false, xpReward: 100 },
  { id: "ach_str_7", title: "WEEKLY DISCIPLINE", description: "Maintain a 7-day active streak.", category: "STREAK ACHIEVEMENTS", iconName: "Flame", badgeStyle: "silver", reqType: "streak_days", reqValue: 7, progress: 0, maxProgress: 7, unlocked: false, xpReward: 150 },
  { id: "ach_str_10", title: "UNBROKEN CHAIN", description: "Maintain a 10-day active streak.", category: "STREAK ACHIEVEMENTS", iconName: "Flame", badgeStyle: "silver", reqType: "streak_days", reqValue: 10, progress: 0, maxProgress: 10, unlocked: false, xpReward: 200 },
  { id: "ach_str_14", title: "FORTNIGHT FORCE", description: "Maintain a 14-day active streak.", category: "STREAK ACHIEVEMENTS", iconName: "Flame", badgeStyle: "gold", reqType: "streak_days", reqValue: 14, progress: 0, maxProgress: 14, unlocked: false, xpReward: 250 },
  { id: "ach_str_21", title: "HABIT FORGER", description: "Maintain a 21-day active streak.", category: "STREAK ACHIEVEMENTS", iconName: "Flame", badgeStyle: "gold", reqType: "streak_days", reqValue: 21, progress: 0, maxProgress: 21, unlocked: false, xpReward: 300 },
  { id: "ach_str_30", title: "STREAK WARRIOR", description: "Maintain a 30-day active streak.", category: "STREAK ACHIEVEMENTS", iconName: "Flame", badgeStyle: "crimson", reqType: "streak_days", reqValue: 30, progress: 0, maxProgress: 30, unlocked: false, xpReward: 400 },
  { id: "ach_str_45", title: "DISCIPLINE COMMANDER", description: "Maintain a 45-day active streak.", category: "STREAK ACHIEVEMENTS", iconName: "ShieldAlert", badgeStyle: "crimson", reqType: "streak_days", reqValue: 45, progress: 0, maxProgress: 45, unlocked: false, xpReward: 500 },
  { id: "ach_str_60", title: "IRON HABIT", description: "Maintain a 60-day active streak.", category: "STREAK ACHIEVEMENTS", iconName: "ShieldAlert", badgeStyle: "crimson", reqType: "streak_days", reqValue: 60, progress: 0, maxProgress: 60, unlocked: false, xpReward: 600 },
  { id: "ach_str_90", title: "QUARTER YEAR TITAN", description: "Maintain a 90-day active streak.", category: "STREAK ACHIEVEMENTS", iconName: "Award", badgeStyle: "ascended", reqType: "streak_days", reqValue: 90, progress: 0, maxProgress: 90, unlocked: false, xpReward: 800 },
  { id: "ach_str_100", title: "CENTURY STREAK", description: "Maintain a 100-day active streak.", category: "STREAK ACHIEVEMENTS", iconName: "Award", badgeStyle: "ascended", reqType: "streak_days", reqValue: 100, progress: 0, maxProgress: 100, unlocked: false, xpReward: 1000 },
  { id: "ach_str_180", title: "HALF YEAR OVERLORD", description: "Maintain a 180-day active streak.", category: "STREAK ACHIEVEMENTS", iconName: "Crown", badgeStyle: "ascended", reqType: "streak_days", reqValue: 180, progress: 0, maxProgress: 180, unlocked: false, xpReward: 1500 },
  { id: "ach_str_250", title: "PERPETUAL MOTION", description: "Maintain a 250-day active streak.", category: "STREAK ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "streak_days", reqValue: 250, progress: 0, maxProgress: 250, unlocked: false, xpReward: 2000 },
  { id: "ach_str_365", title: "YEAR OF POWER", description: "Maintain a 365-day active streak.", category: "STREAK ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "streak_days", reqValue: 365, progress: 0, maxProgress: 365, unlocked: false, xpReward: 3000 },

  // ==========================================
  // HYDRATION GOALS (15 Tiered Milestones)
  // ==========================================
  { id: "ach_h2o_1", title: "HYDRATION INITIATE", description: "Reach your Daily Water Goal once.", category: "HYDRATION ACHIEVEMENTS", iconName: "Droplet", badgeStyle: "bronze", reqType: "water_days", reqValue: 1, progress: 0, maxProgress: 1, unlocked: false, xpReward: 50 },
  { id: "ach_h2o_3", title: "FLUID BALANCE", description: "Reach Daily Water Goal 3 times.", category: "HYDRATION ACHIEVEMENTS", iconName: "Droplet", badgeStyle: "bronze", reqType: "water_days", reqValue: 3, progress: 0, maxProgress: 3, unlocked: false, xpReward: 50 },
  { id: "ach_h2o_5", title: "HYDRO WARRIOR", description: "Reach Daily Water Goal 5 times.", category: "HYDRATION ACHIEVEMENTS", iconName: "Droplets", badgeStyle: "silver", reqType: "water_days", reqValue: 5, progress: 0, maxProgress: 5, unlocked: false, xpReward: 100 },
  { id: "ach_h2o_7", title: "HYDRATED WARRIOR", description: "Reach Daily Water Goal 7 times.", category: "HYDRATION ACHIEVEMENTS", iconName: "Droplets", badgeStyle: "silver", reqType: "water_days", reqValue: 7, progress: 0, maxProgress: 7, unlocked: false, xpReward: 150 },
  { id: "ach_h2o_10", title: "WATER GUARDIAN", description: "Reach Daily Water Goal 10 times.", category: "HYDRATION ACHIEVEMENTS", iconName: "Droplets", badgeStyle: "silver", reqType: "water_days", reqValue: 10, progress: 0, maxProgress: 10, unlocked: false, xpReward: 200 },
  { id: "ach_h2o_14", title: "FORTNIGHT FLUIDS", description: "Reach Daily Water Goal 14 times.", category: "HYDRATION ACHIEVEMENTS", iconName: "Sparkle", badgeStyle: "gold", reqType: "water_days", reqValue: 14, progress: 0, maxProgress: 14, unlocked: false, xpReward: 250 },
  { id: "ach_h2o_21", title: "AQUA DISCIPLINE", description: "Reach Daily Water Goal 21 times.", category: "HYDRATION ACHIEVEMENTS", iconName: "Sparkle", badgeStyle: "gold", reqType: "water_days", reqValue: 21, progress: 0, maxProgress: 21, unlocked: false, xpReward: 300 },
  { id: "ach_h2o_30", title: "AQUA CHAMPION", description: "Reach Daily Water Goal 30 times.", category: "HYDRATION ACHIEVEMENTS", iconName: "Sparkle", badgeStyle: "gold", reqType: "water_days", reqValue: 30, progress: 0, maxProgress: 30, unlocked: false, xpReward: 400 },
  { id: "ach_h2o_45", title: "OCEAN COMMANDER", description: "Reach Daily Water Goal 45 times.", category: "HYDRATION ACHIEVEMENTS", iconName: "Crown", badgeStyle: "crimson", reqType: "water_days", reqValue: 45, progress: 0, maxProgress: 45, unlocked: false, xpReward: 500 },
  { id: "ach_h2o_60", title: "CELLULAR HYDRATION", description: "Reach Daily Water Goal 60 times.", category: "HYDRATION ACHIEVEMENTS", iconName: "Crown", badgeStyle: "crimson", reqType: "water_days", reqValue: 60, progress: 0, maxProgress: 60, unlocked: false, xpReward: 600 },
  { id: "ach_h2o_90", title: "HYDRO OVERLORD", description: "Reach Daily Water Goal 90 times.", category: "HYDRATION ACHIEVEMENTS", iconName: "Crown", badgeStyle: "crimson", reqType: "water_days", reqValue: 90, progress: 0, maxProgress: 90, unlocked: false, xpReward: 800 },
  { id: "ach_h2o_100", title: "HYDRATION MASTER", description: "Reach Daily Water Goal 100 times.", category: "HYDRATION ACHIEVEMENTS", iconName: "Crown", badgeStyle: "ascended", reqType: "water_days", reqValue: 100, progress: 0, maxProgress: 100, unlocked: false, xpReward: 1000 },
  { id: "ach_h2o_150", title: "AQUA LEGEND", description: "Reach Daily Water Goal 150 times.", category: "HYDRATION ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "water_days", reqValue: 150, progress: 0, maxProgress: 150, unlocked: false, xpReward: 1200 },
  { id: "ach_h2o_200", title: "POSEIDON ATHLETE", description: "Reach Daily Water Goal 200 times.", category: "HYDRATION ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "water_days", reqValue: 200, progress: 0, maxProgress: 200, unlocked: false, xpReward: 1500 },
  { id: "ach_h2o_300", title: "IMMORTAL FLUIDS", description: "Reach Daily Water Goal 300 times.", category: "HYDRATION ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "water_days", reqValue: 300, progress: 0, maxProgress: 300, unlocked: false, xpReward: 2500 },

  // ==========================================
  // TIMETABLE DISCIPLINE (15 Tiered Milestones)
  // ==========================================
  { id: "ach_rtn_1", title: "TIMETABLE ARCHITECT", description: "Create and enable your daily routine.", category: "ROUTINE ACHIEVEMENTS", iconName: "Clock", badgeStyle: "bronze", reqType: "routine_days", reqValue: 1, progress: 0, maxProgress: 1, unlocked: false, xpReward: 50 },
  { id: "ach_rtn_3", title: "EARLY BIRD DISCIPLINE", description: "Complete timetable routine tasks for 3 days.", category: "ROUTINE ACHIEVEMENTS", iconName: "Clock", badgeStyle: "bronze", reqType: "routine_days", reqValue: 3, progress: 0, maxProgress: 3, unlocked: false, xpReward: 50 },
  { id: "ach_rtn_5", title: "SCHEDULED WARRIOR", description: "Complete timetable routine tasks for 5 days.", category: "ROUTINE ACHIEVEMENTS", iconName: "CalendarCheck", badgeStyle: "silver", reqType: "routine_days", reqValue: 5, progress: 0, maxProgress: 5, unlocked: false, xpReward: 100 },
  { id: "ach_rtn_7", title: "ROUTINE DISCIPLINE", description: "Complete timetable routine tasks for 7 days.", category: "ROUTINE ACHIEVEMENTS", iconName: "CalendarCheck", badgeStyle: "silver", reqType: "routine_days", reqValue: 7, progress: 0, maxProgress: 7, unlocked: false, xpReward: 150 },
  { id: "ach_rtn_10", title: "TIMETABLE GUARDIAN", description: "Complete timetable routine tasks for 10 days.", category: "ROUTINE ACHIEVEMENTS", iconName: "CalendarCheck", badgeStyle: "silver", reqType: "routine_days", reqValue: 10, progress: 0, maxProgress: 10, unlocked: false, xpReward: 200 },
  { id: "ach_rtn_14", title: "NIGHT OWL CONSISTENCY", description: "Complete timetable routine tasks for 14 days.", category: "ROUTINE ACHIEVEMENTS", iconName: "CheckCircle", badgeStyle: "gold", reqType: "routine_days", reqValue: 14, progress: 0, maxProgress: 14, unlocked: false, xpReward: 250 },
  { id: "ach_rtn_21", title: "WEEKEND WARRIOR", description: "Complete timetable routine tasks for 21 days.", category: "ROUTINE ACHIEVEMENTS", iconName: "CheckCircle", badgeStyle: "gold", reqType: "routine_days", reqValue: 21, progress: 0, maxProgress: 21, unlocked: false, xpReward: 300 },
  { id: "ach_rtn_30", title: "CHRONO COMMANDER", description: "Complete timetable routine tasks for 30 days.", category: "ROUTINE ACHIEVEMENTS", iconName: "CheckCircle", badgeStyle: "gold", reqType: "routine_days", reqValue: 30, progress: 0, maxProgress: 30, unlocked: false, xpReward: 400 },
  { id: "ach_rtn_45", title: "4-WEEK GRIND MASTER", description: "Complete timetable routine tasks for 45 days.", category: "ROUTINE ACHIEVEMENTS", iconName: "Hourglass", badgeStyle: "crimson", reqType: "routine_days", reqValue: 45, progress: 0, maxProgress: 45, unlocked: false, xpReward: 500 },
  { id: "ach_rtn_60", title: "PRECISION TIMEKEEPER", description: "Complete timetable routine tasks for 60 days.", category: "ROUTINE ACHIEVEMENTS", iconName: "Hourglass", badgeStyle: "crimson", reqType: "routine_days", reqValue: 60, progress: 0, maxProgress: 60, unlocked: false, xpReward: 600 },
  { id: "ach_rtn_90", title: "CHRONO TITAN", description: "Complete timetable routine tasks for 90 days.", category: "ROUTINE ACHIEVEMENTS", iconName: "Hourglass", badgeStyle: "crimson", reqType: "routine_days", reqValue: 90, progress: 0, maxProgress: 90, unlocked: false, xpReward: 800 },
  { id: "ach_rtn_100", title: "MASTER OF TIME", description: "Complete timetable routine tasks for 100 days.", category: "ROUTINE ACHIEVEMENTS", iconName: "Hourglass", badgeStyle: "ascended", reqType: "routine_days", reqValue: 100, progress: 0, maxProgress: 100, unlocked: false, xpReward: 1000 },
  { id: "ach_rtn_150", title: "SCHEDULED OVERLORD", description: "Complete timetable routine tasks for 150 days.", category: "ROUTINE ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "routine_days", reqValue: 150, progress: 0, maxProgress: 150, unlocked: false, xpReward: 1200 },
  { id: "ach_rtn_200", title: "CLOCKWORK LEGEND", description: "Complete timetable routine tasks for 200 days.", category: "ROUTINE ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "routine_days", reqValue: 200, progress: 0, maxProgress: 200, unlocked: false, xpReward: 1500 },
  { id: "ach_rtn_300", title: "TEMPORAL EMPEROR", description: "Complete timetable routine tasks for 300 days.", category: "ROUTINE ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "routine_days", reqValue: 300, progress: 0, maxProgress: 300, unlocked: false, xpReward: 2500 },

  // ==========================================
  // XP ACCUMULATION (15 Tiered Milestones)
  // ==========================================
  { id: "ach_prg_100", title: "POWER ASCENT", description: "Accumulate 100 Total XP.", category: "PROGRESSION ACHIEVEMENTS", iconName: "ArrowUpRight", badgeStyle: "bronze", reqType: "total_xp", reqValue: 100, progress: 0, maxProgress: 100, unlocked: false, xpReward: 50 },
  { id: "ach_prg_250", title: "SPARK OF POWER", description: "Accumulate 250 Total XP.", category: "PROGRESSION ACHIEVEMENTS", iconName: "ArrowUpRight", badgeStyle: "bronze", reqType: "total_xp", reqValue: 250, progress: 0, maxProgress: 250, unlocked: false, xpReward: 50 },
  { id: "ach_prg_500", title: "RANK ELEVATION", description: "Accumulate 500 Total XP.", category: "PROGRESSION ACHIEVEMENTS", iconName: "TrendingUp", badgeStyle: "silver", reqType: "total_xp", reqValue: 500, progress: 0, maxProgress: 500, unlocked: false, xpReward: 100 },
  { id: "ach_prg_1k", title: "1,000 XP MILESTONE", description: "Accumulate 1,000 Total XP.", category: "PROGRESSION ACHIEVEMENTS", iconName: "Zap", badgeStyle: "bronze", reqType: "total_xp", reqValue: 1000, progress: 0, maxProgress: 1000, unlocked: false, xpReward: 150 },
  { id: "ach_prg_2k5", title: "2,500 XP ACCUMULATOR", description: "Accumulate 2,500 Total XP.", category: "PROGRESSION ACHIEVEMENTS", iconName: "Zap", badgeStyle: "silver", reqType: "total_xp", reqValue: 2500, progress: 0, maxProgress: 2500, unlocked: false, xpReward: 200 },
  { id: "ach_prg_5k", title: "5,000 XP MILESTONE", description: "Accumulate 5,000 Total XP.", category: "PROGRESSION ACHIEVEMENTS", iconName: "Flame", badgeStyle: "silver", reqType: "total_xp", reqValue: 5000, progress: 0, maxProgress: 5000, unlocked: false, xpReward: 300 },
  { id: "ach_prg_7k5", title: "7,500 XP WARRIOR", description: "Accumulate 7,500 Total XP.", category: "PROGRESSION ACHIEVEMENTS", iconName: "Flame", badgeStyle: "gold", reqType: "total_xp", reqValue: 7500, progress: 0, maxProgress: 7500, unlocked: false, xpReward: 400 },
  { id: "ach_prg_10k", title: "10,000 XP MILESTONE", description: "Accumulate 10,000 Total XP.", category: "PROGRESSION ACHIEVEMENTS", iconName: "Award", badgeStyle: "gold", reqType: "total_xp", reqValue: 10000, progress: 0, maxProgress: 10000, unlocked: false, xpReward: 500 },
  { id: "ach_prg_20k", title: "20,000 XP OVERLORD", description: "Accumulate 20,000 Total XP.", category: "PROGRESSION ACHIEVEMENTS", iconName: "Award", badgeStyle: "crimson", reqType: "total_xp", reqValue: 20000, progress: 0, maxProgress: 20000, unlocked: false, xpReward: 600 },
  { id: "ach_prg_30k", title: "30,000 XP TITAN", description: "Accumulate 30,000 Total XP.", category: "PROGRESSION ACHIEVEMENTS", iconName: "Crown", badgeStyle: "crimson", reqType: "total_xp", reqValue: 30000, progress: 0, maxProgress: 30000, unlocked: false, xpReward: 800 },
  { id: "ach_prg_50k", title: "50,000 XP MILESTONE", description: "Accumulate 50,000 Total XP.", category: "PROGRESSION ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "crimson", reqType: "total_xp", reqValue: 50000, progress: 0, maxProgress: 50000, unlocked: false, xpReward: 1000 },
  { id: "ach_prg_75k", title: "75,000 XP CONQUEROR", description: "Accumulate 75,000 Total XP.", category: "PROGRESSION ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "total_xp", reqValue: 75000, progress: 0, maxProgress: 75000, unlocked: false, xpReward: 1200 },
  { id: "ach_prg_100k", title: "100,000 XP LEGEND", description: "Accumulate 100,000 Total XP.", category: "PROGRESSION ACHIEVEMENTS", iconName: "Crown", badgeStyle: "ascended", reqType: "total_xp", reqValue: 100000, progress: 0, maxProgress: 100000, unlocked: false, xpReward: 1500 },
  { id: "ach_prg_250k", title: "250,000 XP ASCENDED", description: "Accumulate 250,000 Total XP.", category: "PROGRESSION ACHIEVEMENTS", iconName: "Crown", badgeStyle: "ascended", reqType: "total_xp", reqValue: 250000, progress: 0, maxProgress: 250000, unlocked: false, xpReward: 2500 },
  { id: "ach_prg_500k", title: "500,000 XP MYTHIC TITAN", description: "Accumulate 500,000 Total XP.", category: "PROGRESSION ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "total_xp", reqValue: 500000, progress: 0, maxProgress: 500000, unlocked: false, xpReward: 5000 },

  // ==========================================
  // EXERCISE DIVERSITY (15 Tiered Milestones)
  // ==========================================
  { id: "ach_ex_1", title: "MOVEMENT STARTER", description: "Try your 1st distinct exercise.", category: "EXERCISE ACHIEVEMENTS", iconName: "Footprints", badgeStyle: "bronze", reqType: "exercise_count", reqValue: 1, progress: 0, maxProgress: 1, unlocked: false, xpReward: 50 },
  { id: "ach_ex_3", title: "VARIETY INITIATE", description: "Complete 3 distinct exercises.", category: "EXERCISE ACHIEVEMENTS", iconName: "Footprints", badgeStyle: "bronze", reqType: "exercise_count", reqValue: 3, progress: 0, maxProgress: 3, unlocked: false, xpReward: 50 },
  { id: "ach_ex_5", title: "MULTI-MUSCLE ATHLETE", description: "Complete 5 distinct exercises.", category: "EXERCISE ACHIEVEMENTS", iconName: "Layers", badgeStyle: "silver", reqType: "exercise_count", reqValue: 5, progress: 0, maxProgress: 5, unlocked: false, xpReward: 100 },
  { id: "ach_ex_10", title: "VERSATILE ATHLETE", description: "Complete 10 distinct exercises.", category: "EXERCISE ACHIEVEMENTS", iconName: "Layers", badgeStyle: "silver", reqType: "exercise_count", reqValue: 10, progress: 0, maxProgress: 10, unlocked: false, xpReward: 150 },
  { id: "ach_ex_15", title: "ROUTINE EXPANDER", description: "Complete 15 distinct exercises.", category: "EXERCISE ACHIEVEMENTS", iconName: "Layers", badgeStyle: "silver", reqType: "exercise_count", reqValue: 15, progress: 0, maxProgress: 15, unlocked: false, xpReward: 200 },
  { id: "ach_ex_20", title: "TACTICAL VARIETY", description: "Complete 20 distinct exercises.", category: "EXERCISE ACHIEVEMENTS", iconName: "Cpu", badgeStyle: "gold", reqType: "exercise_count", reqValue: 20, progress: 0, maxProgress: 20, unlocked: false, xpReward: 250 },
  { id: "ach_ex_30", title: "FULL BODY ARCHITECT", description: "Complete 30 distinct exercises.", category: "EXERCISE ACHIEVEMENTS", iconName: "Cpu", badgeStyle: "gold", reqType: "exercise_count", reqValue: 30, progress: 0, maxProgress: 30, unlocked: false, xpReward: 300 },
  { id: "ach_ex_40", title: "CROSS-TRAINING WARRIOR", description: "Complete 40 distinct exercises.", category: "EXERCISE ACHIEVEMENTS", iconName: "Cpu", badgeStyle: "gold", reqType: "exercise_count", reqValue: 40, progress: 0, maxProgress: 40, unlocked: false, xpReward: 400 },
  { id: "ach_ex_50", title: "EXERCISE SPECIALIST", description: "Complete 50 distinct exercises.", category: "EXERCISE ACHIEVEMENTS", iconName: "Dumbbell", badgeStyle: "crimson", reqType: "exercise_count", reqValue: 50, progress: 0, maxProgress: 50, unlocked: false, xpReward: 500 },
  { id: "ach_ex_65", title: "LIBRARY CONQUEROR", description: "Complete 65 distinct exercises.", category: "EXERCISE ACHIEVEMENTS", iconName: "Dumbbell", badgeStyle: "crimson", reqType: "exercise_count", reqValue: 65, progress: 0, maxProgress: 65, unlocked: false, xpReward: 600 },
  { id: "ach_ex_80", title: "BIOMECHANICAL MASTER", description: "Complete 80 distinct exercises.", category: "EXERCISE ACHIEVEMENTS", iconName: "Dumbbell", badgeStyle: "crimson", reqType: "exercise_count", reqValue: 80, progress: 0, maxProgress: 80, unlocked: false, xpReward: 800 },
  { id: "ach_ex_100", title: "EXERCISE MASTER", description: "Complete 100 distinct exercises.", category: "EXERCISE ACHIEVEMENTS", iconName: "Dumbbell", badgeStyle: "ascended", reqType: "exercise_count", reqValue: 100, progress: 0, maxProgress: 100, unlocked: false, xpReward: 1000 },
  { id: "ach_ex_120", title: "ENCYCLOPEDIA OF FITNESS", description: "Complete 120 distinct exercises.", category: "EXERCISE ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "exercise_count", reqValue: 120, progress: 0, maxProgress: 120, unlocked: false, xpReward: 1500 },
  { id: "ach_ex_150", title: "UNIVERSAL ATHLETE", description: "Complete 150 distinct exercises.", category: "EXERCISE ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "exercise_count", reqValue: 150, progress: 0, maxProgress: 150, unlocked: false, xpReward: 2500 },
  { id: "ach_ex_200", title: "OMNIPRESENT ATHLETE", description: "Complete 200 distinct exercises.", category: "EXERCISE ACHIEVEMENTS", iconName: "Sparkles", badgeStyle: "ascended", reqType: "exercise_count", reqValue: 200, progress: 0, maxProgress: 200, unlocked: false, xpReward: 3500 }
];
