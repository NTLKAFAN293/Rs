import { type User, type InsertUser, type Script, type InsertScript, type ScriptFilters, type PaginatedScripts, type SiteStats } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getScripts(filters: ScriptFilters): Promise<PaginatedScripts>;
  getScript(id: string): Promise<Script | undefined>;
  createScript(script: InsertScript): Promise<Script>;
  incrementViews(id: string): Promise<void>;
  
  getStats(): Promise<SiteStats>;
}

const sampleScripts: Script[] = [
  {
    id: "1",
    title: "Vexilus Labs - RIVALS سكريبت متقدم",
    description: "سكريبت متقدم للعبة RIVALS يتضمن العديد من المميزات مثل Aimbot و ESP وغيرها من الأدوات المفيدة.",
    code: `-- Vexilus Labs RIVALS Script
local Library = loadstring(game:HttpGet("https://raw.githubusercontent.com/vexilus/ui/main/lib.lua"))()
local Window = Library:CreateWindow("Vexilus Labs - RIVALS")

local Combat = Window:CreateTab("Combat")
Combat:CreateToggle("Aimbot", function(value)
    getgenv().Aimbot = value
end)

Combat:CreateSlider("FOV", 50, 500, 180, function(value)
    getgenv().FOV = value
end)

local ESP = Window:CreateTab("ESP")
ESP:CreateToggle("Player ESP", function(value)
    getgenv().PlayerESP = value
end)

Library:Init()`,
    gameName: "RIVALS",
    gameIcon: null,
    thumbnail: null,
    authorId: "user1",
    authorUsername: "vexscripts",
    authorAvatar: null,
    views: 14710,
    likes: 4,
    rating: 100,
    hasKeySystem: true,
    isMobileFriendly: true,
    isVerified: false,
    isPaid: false,
    isBumped: true,
    isNew: false,
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
  },
  {
    id: "2",
    title: "سكريبت Doors متقدم",
    description: "سكريبت للعبة DOORS يتضمن ESP للوحوش وتجاوز العقبات تلقائياً.",
    code: `-- Doors Script
local Doors = {}
Doors.ESP = true
Doors.AutoDodge = true

game:GetService("RunService").Heartbeat:Connect(function()
    if Doors.ESP then
        for _, entity in pairs(workspace.Entities:GetChildren()) do
            -- ESP Logic
        end
    end
end)

return Doors`,
    gameName: "DOORS",
    gameIcon: null,
    thumbnail: null,
    authorId: "user2",
    authorUsername: "Strivex",
    authorAvatar: null,
    views: 75,
    likes: 0,
    rating: 0,
    hasKeySystem: true,
    isMobileFriendly: false,
    isVerified: false,
    isPaid: false,
    isBumped: false,
    isNew: true,
    createdAt: new Date(Date.now() - 53 * 60 * 1000),
  },
  {
    id: "3",
    title: "Auto Dig and Pull items سكريبت",
    description: "سكريبت أوتو للحفر وسحب العناصر تلقائياً في لعبة Dig to Escape.",
    code: `-- Auto Dig Script
while wait(0.1) do
    local tool = game.Players.LocalPlayer.Character:FindFirstChildOfClass("Tool")
    if tool then
        tool:Activate()
    end
end`,
    gameName: "Dig to Escape",
    gameIcon: null,
    thumbnail: null,
    authorId: "user3",
    authorUsername: "FunctionBloxHub",
    authorAvatar: null,
    views: 69,
    likes: 0,
    rating: 0,
    hasKeySystem: true,
    isMobileFriendly: false,
    isVerified: false,
    isPaid: false,
    isBumped: false,
    isNew: true,
    createdAt: new Date(Date.now() - 60 * 60 * 1000),
  },
  {
    id: "4",
    title: "Insane BEST Script Block.cc",
    description: "سكريبت قوي جداً للعبة THA BRONX 3 مع العديد من المميزات.",
    code: `-- Block.cc Script
loadstring(game:HttpGet("https://block.cc/script"))()`,
    gameName: "THA BRONX 3",
    gameIcon: null,
    thumbnail: null,
    authorId: "user4",
    authorUsername: "Winky",
    authorAvatar: null,
    views: 154,
    likes: 2,
    rating: 0,
    hasKeySystem: false,
    isMobileFriendly: true,
    isVerified: false,
    isPaid: true,
    isBumped: false,
    isNew: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "5",
    title: "Simple Highlight for Games Unite",
    description: "سكريبت بسيط لإضاءة اللاعبين في لعبة Games Unite Testing Place.",
    code: `-- Highlight Script
for _, player in pairs(game.Players:GetPlayers()) do
    if player.Character then
        local highlight = Instance.new("Highlight")
        highlight.Parent = player.Character
    end
end`,
    gameName: "Games Unite Testing Place",
    gameIcon: null,
    thumbnail: null,
    authorId: "user5",
    authorUsername: "Sirconsensus",
    authorAvatar: null,
    views: 222,
    likes: 2,
    rating: 0,
    hasKeySystem: false,
    isMobileFriendly: false,
    isVerified: false,
    isPaid: false,
    isBumped: false,
    isNew: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "6",
    title: "Algeria hub (بدون مفتاح)",
    description: "هاب جزائري للعبة Scary Shawarma Kiosk بدون الحاجة لمفتاح.",
    code: `-- Algeria Hub
loadstring(game:HttpGet("https://algeria-hub.com/main.lua"))()`,
    gameName: "Scary Shawarma Kiosk",
    gameIcon: null,
    thumbnail: null,
    authorId: "user6",
    authorUsername: "africanfaris",
    authorAvatar: null,
    views: 224,
    likes: 2,
    rating: 0,
    hasKeySystem: false,
    isMobileFriendly: false,
    isVerified: false,
    isPaid: false,
    isBumped: false,
    isNew: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "7",
    title: "ManaV2ForRoblox [Xeno/Solara support]",
    description: "سكريبت Mana V2 للعبة Murder Mystery 2 مع دعم Xeno و Solara.",
    code: `-- ManaV2 Script
local Mana = loadstring(game:HttpGet("https://mana.gg/v2"))()
Mana:Initialize()
Mana:EnableESP()
Mana:EnableAimbot()`,
    gameName: "Murder Mystery 2",
    gameIcon: null,
    thumbnail: null,
    authorId: "user7",
    authorUsername: "Maanaaa",
    authorAvatar: null,
    views: 52470,
    likes: 10,
    rating: 26,
    hasKeySystem: false,
    isMobileFriendly: false,
    isVerified: true,
    isPaid: false,
    isBumped: true,
    isNew: false,
    createdAt: new Date(Date.now() - 150 * 24 * 60 * 60 * 1000),
  },
  {
    id: "8",
    title: "Auto Macro, Place Anywhere للـ UTD",
    description: "سكريبت متقدم للعبة Universal Tower Defense مع Auto Macro و Place Anywhere.",
    code: `-- UTD Script
local UTD = {}
UTD.AutoMacro = true
UTD.PlaceAnywhere = true
UTD.AutoCards = true

-- Main loop
while wait(1) do
    if UTD.AutoMacro then
        -- Auto macro logic
    end
end`,
    gameName: "Universal Tower Defense",
    gameIcon: null,
    thumbnail: null,
    authorId: "user8",
    authorUsername: "Apelsinka",
    authorAvatar: null,
    views: 6610,
    likes: 1,
    rating: 0,
    hasKeySystem: true,
    isMobileFriendly: true,
    isVerified: true,
    isPaid: false,
    isBumped: true,
    isNew: false,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: "9",
    title: "سكريبت Forsaken الأسطوري",
    description: "سكريبت متميز للعبة Forsaken مع العديد من المميزات الحصرية.",
    code: `-- Forsaken Script
loadstring(game:HttpGet("https://forsaken.gg/script.lua"))()`,
    gameName: "Forsaken",
    gameIcon: null,
    thumbnail: null,
    authorId: "user9",
    authorUsername: "ytkytkj6yjur7y",
    authorAvatar: null,
    views: 412,
    likes: 3,
    rating: 100,
    hasKeySystem: false,
    isMobileFriendly: true,
    isVerified: false,
    isPaid: false,
    isBumped: false,
    isNew: false,
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
  },
  {
    id: "10",
    title: "Swordburst 2 Script OP Kill Aura",
    description: "سكريبت قوي للعبة Swordburst 2 مع Kill Aura سريع وTeleport للوحوش.",
    code: `-- Swordburst 2 Script
local SB2 = {}
SB2.KillAura = true
SB2.TeleportMob = true

game:GetService("RunService").RenderStepped:Connect(function()
    if SB2.KillAura then
        -- Kill aura logic
    end
end)`,
    gameName: "Swordburst 2",
    gameIcon: null,
    thumbnail: null,
    authorId: "user10",
    authorUsername: "KapaoHub",
    authorAvatar: null,
    views: 396,
    likes: 0,
    rating: 0,
    hasKeySystem: true,
    isMobileFriendly: false,
    isVerified: false,
    isPaid: false,
    isBumped: false,
    isNew: false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: "11",
    title: "Jump into Metroman (بدون مفتاح)",
    description: "سكريبت شامل للعبة Jump Into Metroman يتضمن جميع المميزات.",
    code: `-- Jump into Metroman Script
loadstring(game:HttpGet("https://metroman.gg/full.lua"))()`,
    gameName: "Jump Into Metroman",
    gameIcon: null,
    thumbnail: null,
    authorId: "user11",
    authorUsername: "Inferno",
    authorAvatar: null,
    views: 445,
    likes: 1,
    rating: 0,
    hasKeySystem: false,
    isMobileFriendly: false,
    isVerified: false,
    isPaid: false,
    isBumped: false,
    isNew: false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: "12",
    title: "سكريبت قوي للـ Chop Your Tree",
    description: "سكريبت أوتو قطع الأشجار والتجميع التلقائي.",
    code: `-- Chop Your Tree Script
while wait(0.5) do
    local tree = workspace:FindFirstChild("Trees"):GetChildren()[1]
    if tree then
        game.Players.LocalPlayer.Character:MoveTo(tree.Position)
        wait(0.1)
        game:GetService("VirtualInputManager"):SendKeyEvent(true, "E", false, game)
    end
end`,
    gameName: "Chop Your Tree",
    gameIcon: null,
    thumbnail: null,
    authorId: "user12",
    authorUsername: "ACE97x",
    authorAvatar: null,
    views: 468,
    likes: 1,
    rating: 0,
    hasKeySystem: true,
    isMobileFriendly: false,
    isVerified: false,
    isPaid: false,
    isBumped: false,
    isNew: false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: "13",
    title: "AUTO PIANO UNIVERSAL - 500+ أغنية",
    description: "سكريبت بيانو أوتوماتيكي يعمل على جميع الألعاب مع أكثر من 500 أغنية.",
    code: `-- Universal Auto Piano
local Piano = loadstring(game:HttpGet("https://auto-piano.com/main.lua"))()
Piano:LoadSongs()
Piano:SetRealistic(true)
Piano:Play("Moonlight Sonata")`,
    gameName: "Universal Script",
    gameIcon: null,
    thumbnail: null,
    authorId: "user13",
    authorUsername: "hellohellohell012321",
    authorAvatar: null,
    views: 140380,
    likes: 115,
    rating: 91,
    hasKeySystem: true,
    isMobileFriendly: true,
    isVerified: true,
    isPaid: false,
    isBumped: true,
    isNew: false,
    createdAt: new Date(Date.now() - 300 * 24 * 60 * 60 * 1000),
  },
  {
    id: "14",
    title: "DP HUB – Ultimate Script",
    description: "هاب متكامل للعبة The Strongest Battlegrounds مع جميع المميزات.",
    code: `-- DP HUB Script
loadstring(game:HttpGet("https://dp-hub.com/ultimate.lua"))()`,
    gameName: "The Strongest Battlegrounds",
    gameIcon: null,
    thumbnail: null,
    authorId: "user14",
    authorUsername: "Iamunknown77",
    authorAvatar: null,
    views: 838,
    likes: 3,
    rating: 100,
    hasKeySystem: false,
    isMobileFriendly: true,
    isVerified: false,
    isPaid: false,
    isBumped: false,
    isNew: false,
    createdAt: new Date(Date.now() - 9 * 60 * 60 * 1000),
  },
  {
    id: "15",
    title: "Prime X Hub",
    description: "هاب Prime X للعبة Invisible Hide and Seek مع مميزات متقدمة.",
    code: `-- Prime X Hub
local PrimeX = loadstring(game:HttpGet("https://primex.gg/hub.lua"))()
PrimeX:Initialize()`,
    gameName: "Invisible Hide and Seek",
    gameIcon: null,
    thumbnail: null,
    authorId: "user15",
    authorUsername: "WENDIGO",
    authorAvatar: null,
    views: 725,
    likes: 0,
    rating: 0,
    hasKeySystem: true,
    isMobileFriendly: true,
    isVerified: false,
    isPaid: false,
    isBumped: false,
    isNew: false,
    createdAt: new Date(Date.now() - 9 * 60 * 60 * 1000),
  },
  {
    id: "16",
    title: "Blox Fruits Auto Farm Hub",
    description: "سكريبت أوتو فارم متقدم للعبة Blox Fruits مع جميع المميزات.",
    code: `-- Blox Fruits Script
local BF = loadstring(game:HttpGet("https://bloxfruits.gg/autofarm.lua"))()
BF:AutoFarm()
BF:AutoQuest()
BF:AutoRaid()`,
    gameName: "Blox Fruits",
    gameIcon: null,
    thumbnail: null,
    authorId: "user16",
    authorUsername: "BloxMaster",
    authorAvatar: null,
    views: 25000,
    likes: 50,
    rating: 95,
    hasKeySystem: false,
    isMobileFriendly: true,
    isVerified: true,
    isPaid: false,
    isBumped: false,
    isNew: false,
    createdAt: new Date(Date.now() - 10 * 60 * 60 * 1000),
  },
];

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private scripts: Map<string, Script>;

  constructor() {
    this.users = new Map();
    this.scripts = new Map();
    
    sampleScripts.forEach(script => {
      this.scripts.set(script.id, script);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, avatar: null, isVerified: false, isPro: false };
    this.users.set(id, user);
    return user;
  }

  async getScripts(filters: ScriptFilters): Promise<PaginatedScripts> {
    let scripts = Array.from(this.scripts.values());

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      scripts = scripts.filter(
        (s) =>
          s.title.toLowerCase().includes(searchLower) ||
          s.gameName.toLowerCase().includes(searchLower) ||
          s.authorUsername.toLowerCase().includes(searchLower)
      );
    }

    if (filters.hasKeySystem !== undefined) {
      scripts = scripts.filter((s) => s.hasKeySystem === filters.hasKeySystem);
    }

    if (filters.isMobileFriendly !== undefined) {
      scripts = scripts.filter((s) => s.isMobileFriendly === filters.isMobileFriendly);
    }

    if (filters.isVerified !== undefined) {
      scripts = scripts.filter((s) => s.isVerified === filters.isVerified);
    }

    if (filters.tab === "trending") {
      scripts = scripts.sort((a, b) => (b.views || 0) - (a.views || 0));
    } else {
      scripts = scripts.sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return dateB - dateA;
      });
    }

    const total = scripts.length;
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const paginatedScripts = scripts.slice(startIndex, startIndex + limit);

    return {
      scripts: paginatedScripts,
      total,
      page,
      totalPages,
    };
  }

  async getScript(id: string): Promise<Script | undefined> {
    return this.scripts.get(id);
  }

  async createScript(insertScript: InsertScript): Promise<Script> {
    const id = randomUUID();
    const script: Script = {
      ...insertScript,
      id,
      views: 0,
      likes: 0,
      rating: 0,
      isNew: true,
      createdAt: new Date(),
    };
    this.scripts.set(id, script);
    return script;
  }

  async incrementViews(id: string): Promise<void> {
    const script = this.scripts.get(id);
    if (script) {
      script.views = (script.views || 0) + 1;
      this.scripts.set(id, script);
    }
  }

  async getStats(): Promise<SiteStats> {
    return {
      registeredUsers: this.users.size + 81,
      guests: Math.floor(Math.random() * 500) + 1500,
      totalScripts: this.scripts.size + 14053,
    };
  }
}

export const storage = new MemStorage();
