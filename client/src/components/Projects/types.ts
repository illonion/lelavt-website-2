export type Category = "emotes" | "osu" | "art" | "video";
export type Filter = "all" | Category;

type Shared = {
    title: string;
    category: Category;
    thumbnail: string;
    href: string;
};

export type MediaProject = Shared & { type: "image" | "video"; full: string };
export type YouTubeProject = Shared & { type: "youtube" };
export type Project = MediaProject | YouTubeProject;