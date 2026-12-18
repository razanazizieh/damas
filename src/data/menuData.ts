import { siteConfig, type CatalogItem } from '../config/siteConfig';

export type DrinkItem = CatalogItem;
export type MenuCategory = (typeof siteConfig.menu.homeCategories)[number];
export type FullMenuCategory = (typeof siteConfig.menu.fullCategories)[number];
export type { HeroDeckCard, FlavorMood, BrewingGuide, CafeLocation } from '../config/siteConfig';

export const HERO_DECK_CARDS = siteConfig.hero.deckCards;
export const CRAFT_ASSETS = siteConfig.assets;
export const MENU_CATEGORIES = siteConfig.menu.homeCategories;
export const FULL_MENU_CATEGORIES = siteConfig.menu.fullCategories;
export const SIGNATURE_DRINKS = siteConfig.menu.items.filter((item) => item.featuredOnHome);
export const FULL_CATALOG = siteConfig.menu.items;
export const FLAVOR_MOODS = siteConfig.flavorMoods;
export const SPACE_SCHEDULE = siteConfig.spaceSchedule;
