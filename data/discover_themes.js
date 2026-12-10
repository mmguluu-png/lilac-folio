// Lilac Folio — Discover: theme trails + a daily "find".
// Ideas to learn about and explore, not recommendations. Live numbers come from live_market.js.
window.LILAC_THEMES = [
  {
    id: "quantum", name: "Quantum computing", jp: "りょうし", sticker: "./assets/stickers/sectors/quantum_cat.png",
    hook: "Computers that use atoms and light instead of ordinary chips.",
    why: "If they work at scale, they could crack problems today's computers can't: new medicines, batteries, codes.",
    catch: "Mostly lab experiments today, with little revenue. Pure quantum stocks can halve and double again.",
    basket: "QTUM", picks: ["IONQ", "RGTI", "QBTS", "QUBT"]
  },
  {
    id: "power", name: "Power for AI", jp: "でんき", sticker: "./assets/stickers/discovery/nuclear_power.png",
    hook: "Every AI data center needs a power plant's worth of electricity.",
    why: "Tech giants are signing long deals for nuclear and grid power, turning sleepy utilities into an AI story.",
    catch: "Tied to rules, interest rates and fuel prices. Nuclear names swing much more than normal utilities.",
    basket: "XLU", picks: ["NLR", "CEG", "NEE"]
  },
  {
    id: "chips", name: "AI chips", jp: "チップ", sticker: "./assets/stickers/sectors/semiconductor_bear.png",
    hook: "The picks and shovels of the AI gold rush.",
    why: "Whoever wins in AI apps, they all have to buy chips and memory from a small group of makers.",
    catch: "Chips run in boom-and-bust cycles. Big run-ups are often followed by deep drops.",
    basket: "SMH", picks: ["NVDA", "AVGO", "AMD"]
  },
  {
    id: "shield", name: "Cyber & water", jp: "まもる", sticker: "./assets/stickers/discovery/cyber_shield.png",
    hook: "Things every company and city must pay for, hype or not.",
    why: "Hacks keep getting costlier and old water pipes keep wearing out, so spending tends to keep coming.",
    catch: "Popular cyber names can get pricey; water is steady but rarely exciting.",
    basket: "CIBR", picks: ["PANW", "PHO"]
  },
  {
    id: "health", name: "Health & longevity", jp: "けんこう", sticker: "./assets/stickers/sectors/healthcare_robot.png",
    hook: "More people living longer means more medicine, surgery and care.",
    why: "From weight-loss drugs to surgical robots, health spending grows in good and bad economies.",
    catch: "Drug trials fail, patents expire and governments push prices down.",
    basket: "XLV", picks: ["LLY", "JNJ", "ISRG"]
  },
  {
    id: "fortress", name: "Quiet fortresses", jp: "しろ", sticker: "./assets/stickers/discovery/shopping_moat.png",
    hook: "Boring businesses with a moat almost nobody can cross.",
    why: "Membership fees, card swipes, jet-engine repairs: steady money that keeps coming in recessions too.",
    catch: "Rarely cheap, and they won't double fast when hype stocks are flying.",
    basket: "BRK-B", basketLabel: "Easy way in · one company that owns dozens", picks: ["COST", "V", "WMT", "GE"]
  }
];

// The daily find: one interesting company or fund, rotating every day.
window.LILAC_FINDS = [
  { sym: "QTUM", theme: "quantum", sticker: "./assets/stickers/sectors/quantum_cat.png",
    hook: "Want a ticket to quantum without betting on one lab?",
    story: "QTUM holds dozens of quantum and advanced-computing companies at once, from tiny pure plays to big chipmakers.",
    catch: "Still swings hard: the whole theme moves on hype and headlines." },
  { sym: "IONQ", theme: "quantum", sticker: "./assets/stickers/sectors/quantum_cat.png",
    hook: "Trapping single atoms to build a computer.",
    story: "IonQ is one of the best-known pure quantum companies. Its machines are rented out through the big cloud platforms.",
    catch: "Small sales compared with its price. A true high-risk, small-slice idea." },
  { sym: "CEG", theme: "power", sticker: "./assets/stickers/discovery/nuclear_power.png",
    hook: "The company bringing an old nuclear plant back for AI.",
    story: "Constellation runs the largest fleet of nuclear plants in the U.S. and sells clean, always-on power to tech companies.",
    catch: "Priced for big growth, so disappointments hit hard." },
  { sym: "NLR", theme: "power", sticker: "./assets/stickers/discovery/nuclear_power.png",
    hook: "Uranium miners and nuclear builders in one basket.",
    story: "NLR spreads money across uranium producers and nuclear utilities around the world.",
    catch: "Uranium prices and government policy can move it 30%+ in months." },
  { sym: "XLU", theme: "power", sticker: "./assets/stickers/discovery/power_grid.png",
    hook: "The sleepy utility basket that joined the AI story.",
    story: "XLU holds the big U.S. power and gas companies. They earn steady bills and pay dividends.",
    catch: "Often slips when interest rates rise." },
  { sym: "AVGO", theme: "chips", sticker: "./assets/stickers/sectors/semiconductor_bear.png",
    hook: "The chip company that builds custom AI brains for the giants.",
    story: "Broadcom designs custom AI chips and networking gear that tie huge data centers together.",
    catch: "A big part of its sales depends on a few huge customers." },
  { sym: "PANW", theme: "shield", sticker: "./assets/stickers/discovery/cyber_shield.png",
    hook: "A security guard for thousands of companies' networks.",
    story: "Palo Alto Networks sells firewalls and cloud security on subscriptions, so most revenue repeats each year.",
    catch: "Popular and expensive; slower growth gets punished." },
  { sym: "PHO", theme: "shield", sticker: "./assets/stickers/discovery/water_drop.png",
    hook: "Pipes, pumps and filters: the water nobody thinks about.",
    story: "PHO owns companies that move, measure and clean water, a need that never goes away.",
    catch: "Steady, not thrilling. It won't keep up in a tech boom." },
  { sym: "LLY", theme: "health", sticker: "./assets/stickers/sectors/healthcare_robot.png",
    hook: "The weight-loss drug giant.",
    story: "Eli Lilly makes some of the most in-demand GLP-1 medicines for diabetes and weight loss.",
    catch: "Already priced for a lot of success; rivals are racing in." },
  { sym: "ISRG", theme: "health", sticker: "./assets/stickers/sectors/healthcare_robot.png",
    hook: "Robots in the operating room.",
    story: "Intuitive Surgical's da Vinci robots help surgeons operate through tiny cuts. Hospitals keep buying the tools every surgery uses.",
    catch: "Pricey, and new competitors are coming. (You already own some.)" },
  { sym: "COST", theme: "fortress", sticker: "./assets/stickers/discovery/shopping_moat.png",
    hook: "A store that earns money before you buy anything.",
    story: "Costco's membership fees bring in steady cash, and most members renew every year.",
    catch: "Rarely on sale. Its price usually reflects how loved it is." },
  { sym: "GE", theme: "fortress", sticker: "./assets/stickers/discovery/aerospace_jet.png",
    hook: "The jet engines on a huge share of the world's planes.",
    story: "GE Aerospace sells engines and then earns for decades servicing them.",
    catch: "Air-travel slumps and supply problems can hurt." },
  { sym: "BRK-B", theme: "fortress", sticker: "./assets/stickers/sectors/broad_basket.png",
    hook: "A whole mini-economy in one stock.",
    story: "Berkshire Hathaway owns railroads, insurers, energy companies and a big stock portfolio, with a mountain of cash.",
    catch: "Grows slowly, and the Buffett era is handing over to new leaders." },
  { sym: "AVUV", theme: "fortress", sticker: "./assets/stickers/sectors/equal_weight.png",
    hook: "The small, cheap companies everyone forgets.",
    story: "AVUV buys small U.S. companies trading at low prices, a corner the big indexes barely touch.",
    catch: "Can lag the big names for years at a time." }
];
