import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Play, Star, Users } from 'lucide-react';
import clawballImage from '@/assets/clawball.png';
import pixel78Image from '@/assets/pixel78.jpg';
import yukiImage from '@/assets/yuki.png';
import thelineImage from '@/assets/theline.jpg';
import sansarImage from '@/assets/sansar.jpg';
import residiuumImage from '@/assets/residiuum.jpg';
import boogieImage from '@/assets/boogie.jpg';
import lonelandImage from '@/assets/loneland.jpg';
import shieldimpactImage from '@/assets/shieldimpact.jpg';
import wellsImage from '@/assets/wells.jpg';
import jequiImage from '@/assets/jequi.jpg';
import oleImage from '@/assets/ole.jpg';

type Game = {
  title: string;
  status?: string;
  role: string;
  year: string;
  description: string;
  contribution?: string;
  technologies: string[];
  stats: { company: string; platform: string };
  image: string;
  links?: { label: string; url: string }[];
  featured?: boolean;
};

const Games = () => {
  const games: Game[] = [
    {
      title: "Pixel Ripped 1978",
      role: "Lead Gameplay Programmer",
      year: "2021-2023",
      description: "Pixel Ripped 1978 is a VR game where you play as a programmer at Atari in 1978, blending 2D retro gameplay with a 3D VR world.",
      contribution: "Technical lead on a team that grew from a few developers to around 30 people. Contributed to direction, scope and prioritization, and to developing and coordinating tools used across projects (testing tools, level editors, dialogue systems). Introduced code review, feature freeze, Git Flow and technical documentation.",
      technologies: ["Unity", "C#", "Custom Tools", "Analytics", "HLSL", "VR", "AI"],
      stats: { company: "ARVORE Immersive", platform: "PC, PS5, Meta Quest" },
      image: pixel78Image,
      links: [
        { label: "Steam", url: "https://store.steampowered.com/app/2360690/" },
        { label: "Atari store", url: "https://atari.com/products/pixel-ripped-1978" },
        { label: "ARVORE page", url: "https://arvore.io/games/pixel-ripped-1978" }
      ],
      featured: true
    },
    {
      title: "Yuki Space Ranger",
      role: "Lead Gameplay Programmer",
      year: "2020-2021",
      description: "Yuki is a VR Bullet Hell Roguelike mashup where you embody a space ranger and venture through a fantastic cosmos, dodging obstacles and bullets and fighting hordes of space monsters.",
      contribution: "Implemented the entire bullet system with Unity's Job System and rendered all bullets with indirect rendering (Unity DrawInstanced commands), enabling thousands of bullets on Meta Quest.",
      technologies: ["Unity", "C#", "Optimization", "Graphics", "VR","Procedural Generation"],
      stats: { company: "ARVORE Immersive", platform: "PC, PS4, Meta Quest" },
      image: yukiImage,
      links: [
        { label: "Steam", url: "https://store.steampowered.com/app/1184500/" },
        { label: "ARVORE page", url: "https://arvore.io/games/yuki-space-ranger" }
      ],
      featured: true
    },
    {
      title: "The Line",
      role: "Gameplay Programmer",
      year: "2019",
      description: "The Line is an interactive VR narrative where users explore a magical world and follow the love story of Pedro and Rosa, two miniature dolls hesitant to break boundaries to be together.",
      technologies: ["Unity", "C#", "VR"],
      stats: { company: "ARVORE Immersive", platform: "PC, Meta Quest" },
      image: thelineImage,
      links: [
        { label: "Steam", url: "https://store.steampowered.com/app/1214980/" },
        { label: "ARVORE page", url: "https://arvore.io/games/the-line" }
      ],
      featured: true
    },
    {
      title: "Clawball",
      role: "Senior Specialist Gameplay Developer",
      year: "2023-2025",
      description: "Clawball is a multiplayer Cat vs. Cat VR Soccer Game featuring fast-paced action, physics-based gameplay, and a vibrant art style.",
      contribution: "Worked on multiplayer in Unreal (dedicated server, matchmaking and voice chat), on its backend and live operation and on gameplay features, and left tools and structures that kept helping the team after I left the project.",
      technologies: ["Unreal", "C++", "Networking", "Physics", "Blueprint", "UI" , "VR"],
      stats: { company: "ARVORE Immersive", platform: "Meta Quest" },
      image: clawballImage,
      links: [
        { label: "ARVORE page", url: "https://arvore.io/games/clawball" },
        { label: "Meta Quest Store", url: "https://www.meta.com/experiences/clawball/7890078401040025/" }
      ],
      featured: true
    },
    {
      title: "Boogie Race",
      role: "Senior Gameplay Programmer",
      year: "2024",
      description: "Boogie Race is an online multiplayer racing game based on a pre-existing Iron Studios IP.",
      technologies: ["Custom Engine", "Rust", "Gameplay", "Networking", "UI"],
      stats: { company: "Iron Studios", platform: "PC" },
      image: boogieImage,
    },
    {
      title: "Residiuum",
      role: "Senior Gameplay Programmer",
      year: "2023",
      description: "Residiuum is a third-person action game in development by Iron Studios, featuring impressive graphics and immersive gameplay.",
      technologies: ["Unreal", "C++", "Gameplay", "Animation", "AI"],
      stats: { company: "Iron Studios", platform: "PC" },
      image: residiuumImage,
      links: [
        { label: "Trailer", url: "https://www.youtube.com/watch?v=ELy1kiE4PqY" }
      ]
    },
    {
      title: "Sansar",
      role: "Gameplay Programmer",
      year: "2018",
      description: "Sansar is the ultimate playground for creative mind and virtual explorers. Create your avatar, design worlds and join events organized by the community.",
      contribution: "Maintenance and bug fixing on Sansar's in-house engine.",
      technologies: ["Custom Engine", "C++", "Networking", "UI", "Noesis"],
      stats: { company: "Sansar", platform: "PC" },
      image: sansarImage,
      links: [
        { label: "Steam", url: "https://store.steampowered.com/app/586110/" },
        { label: "Sansar", url: "https://www.sansar.com/" }
      ]
    },
    {
      title: "Olé - Card Game",
      status: "In development",
      role: "Senior Gameplay Programmer",
      year: "2020-2024",
      description: "Olé is a soccer card game with multiplayer features, where players can collect cards and build their own teams to compete against others.",
      technologies: ["Unreal", "C++", "Optimization", "Gameplay", "UI", "Multiplayer"],
      stats: { company: "Magitech Games", platform: "PC" },
      image: oleImage,
      links: [
        { label: "Steam page", url: "https://store.steampowered.com/app/1329210/Ole_Card_Game/" }
      ]
    },
    {
      title: "Lone Land",
      role: "Gameplay Programmer",
      year: "2018-2019",
      description: "Lone Land is a contemplative platformer where you play as an unknown protagonist exploring a mysterious world revealed through environmental storytelling.",
      technologies: ["Unreal", "C++", "Optimization", "Gameplay", "UI"],
      stats: { company: "Magitech Games", platform: "PC" },
      image: lonelandImage,
      links: [
        { label: "Steam", url: "https://store.steampowered.com/app/1216590/Lone_Land/" }
      ]
    },
    {
      title: "Shield Impact",
      role: "Gameplay Programmer",
      year: "2017-2018",
      description: "Shield Impact is an action survival game where a gladiator with only one shield will be challenged by rising hordes of enemies in an arena in ancient Rome.",
      technologies: ["Unity", "C#", "Gameplay", "UI", "Custom Tools"],
      stats: { company: "Magitech Games", platform: "PC" },
      image: shieldimpactImage,
      links: [
        { label: "Steam", url: "https://store.steampowered.com/app/771680/Shield_Impact/" }
      ]
    },
    {
      title: "Wells",
      role: "Gameplay Programmer",
      year: "2014-2017",
      description: "Wells is an action side-scrolling game into a steampunk universe with a lot of enemies, explosions and gigantic bosses.",
      contribution: "Gameplay programmer; helped with the Xbox port.",
      technologies: ["Unity", "C#", "Gameplay", "UI", "Custom Tools", "AI", "HLSL"],
      stats: { company: "Tower Up Studios", platform: "Xbox, PC, MAC, Linux" },
      image: wellsImage,
      links: [
        { label: "Steam", url: "https://store.steampowered.com/app/528430/" },
        { label: "Tower Up Studios", url: "https://towerupstudios.com/wells/" }
      ]
    },
    {
      title: "Jequi's Dream",
      role: "Junior Gameplay Programmer",
      year: "2015-2016",
      description: "Jequi's Dream is a dual-character endless runner where collecting water restores life and helps a new valley come to bloom.",
      technologies: ["Unity", "C#", "Gameplay", "UI"],
      stats: { company: "Tower Up Studios", platform: "Android, iOS" },
      image: jequiImage,
      links: [
        { label: "Tower Up Studios", url: "https://towerupstudios.com/jequi/en/" }
      ]
    }
  ];

  return (
    <section id="games" className="py-20 bg-gaming-bg-primary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gaming-text mb-6">
              Featured <span className="text-gaming-primary">Games</span>
            </h2>
            <p className="text-xl text-gaming-text-muted max-w-3xl mx-auto">
              A showcase of the games I've worked on,
              demonstrating my expertise across different genres and platforms.
            </p>
          </div>

          {/* Games Grid */}
          <div className="space-y-8">
            {games.map((game, index) => (
              <Card
                key={index}
                className={`overflow-hidden bg-gradient-card border-gaming-bg-tertiary hover:shadow-gaming transition-all duration-300 ${
                  game.featured ? 'ring-2 ring-gaming-primary/50' : ''
                }`}
              >
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Game Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={game.image}
                      alt={game.title}
                      className="w-full h-64 lg:h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                    {game.featured && (
                      <div className="absolute top-4 left-4 bg-gaming-primary text-gaming-bg-primary px-3 py-1 rounded-full text-sm font-semibold">
                        Featured
                      </div>
                    )}
                  </div>

                  {/* Game Info */}
                  <div className="p-8">
                    <div className="mb-4">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold text-gaming-text">
                          {game.title}
                        </h3>
                        {game.status && (
                          <span className="border border-gaming-secondary text-gaming-secondary px-3 py-1 rounded-full text-sm font-semibold">
                            {game.status}
                          </span>
                        )}
                      </div>
                      <p className="text-gaming-primary font-semibold">
                        {game.role} • {game.year}
                      </p>
                    </div>

                    <p className="text-gaming-text-muted mb-6">
                      {game.description}
                    </p>

                    {game.contribution && (
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gaming-text mb-2">My contribution</h4>
                        <p className="text-gaming-text-muted text-sm">
                          {game.contribution}
                        </p>
                      </div>
                    )}

                    {/* Technologies */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gaming-text mb-2">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {game.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-gaming-bg-tertiary text-gaming-text-muted text-sm rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-8 justify-center">
                      <div className="text-center">
                        <span className="text-gaming-text font-semibold block mb-1">{game.stats.company}</span>
                        <p className="text-gaming-text-muted text-sm">Company</p>
                      </div>
                      <div className="text-center">
                        <span className="text-gaming-text font-semibold block mb-1">{game.stats.platform}</span>
                        <p className="text-gaming-text-muted text-sm">Platform</p>
                      </div>
                    </div>

                    {/* Links */}
                    {game.links && (
                      <div className="flex flex-wrap gap-3 mt-6">
                        {game.links.map((link) => (
                          <Button key={link.url} variant="gaming-outline" size="sm" asChild>
                            <a href={link.url} target="_blank" rel="noopener noreferrer">
                              {link.label}
                              <ExternalLink className="h-4 w-4 ml-2" />
                            </a>
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Games;