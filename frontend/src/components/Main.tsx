import React, {
  ComponentType,
  CSSProperties,
  isValidElement,
  ReactNode,
  useState,
} from "react";
import {
  Moped ,
  MapPin,
  Search,
  BadgeCheck,
  ArrowRight,
  Flame,
  Soup,
  Utensils,
  Sprout,
  Heart,
  Star,
  Plus,
  IndianRupee,
  ShieldCheck,
  Leaf,
  Motorbike,
  Shop,
  PureVegIcon,
} from "../utils/Icons";
import { useDevice } from "../hooks/useDevice";
import { Tokens } from "../utils/Images";
import { color } from "framer-motion";

export type Iconsprops =
  | string
  | ComponentType<{
      className?: string;
      fill?: string;
      color?: string;
      size?: string;
    }>
  | ReactNode;

interface IconStruct {
  icon: Iconsprops;
  Size?: number;
  Color?: string;
}

type DarkBrownButton = {
  text: string;
  icon?: { Data: IconStruct };
  BGcolor?: string;
};

type DiningEcosystemCard = {
  title: {
    titleData: {
      text: string;
      textColor: string;
      BGColor?: string;
      icon: { Data: IconStruct };
    };
  };

  ImagSRC: string;

  headingandDesc: { Heading: { Heading: string; desc: string } };

  quote: { QuoteData: { Quotetitle: string; QuoteIcon: { Data: IconStruct } } };

  BTNtext: {
    BTNData: {
      BTNtext: string;
      BTNIcon: { Data: IconStruct; BTNBGcolor?: string };
    };
  };
};

export interface textItemsData {
  Text: string;
  TextSize?: number;
  TextColor?: string;
  BGcolor?: string;
}

type Price = Omit<textItemsData, "Text" | "TextColor"> & { Price: number };

export interface CombineData extends textItemsData {
  PureVegIcon?: Iconsprops;
  Bgcolor?: string;
  fillColor?: string;
  TextFirst?: boolean;
  IconSize?: number;
  IconsColor?: string;
}

type isVegOrNonVeg = {
  PureVeg: CombineData;
  Rating: CombineData;
  BGImage: string;

  FromPlace: textItemsData;
  PlaceName: textItemsData;
  Dishtitle: textItemsData;
  DishDesc: textItemsData;

  PriceComment: textItemsData;
  Price: Price;
};

const rendericon = function P(
  icon: Iconsprops = "#FFFFFF",
  Size: number = 1,
  Color?: string,
  fillColor: string = "#FFFFFF",
) {
  if (icon) {
    if (typeof icon == "string") {
      return (
        <img
          style={{ width: `${Size}px`, height: `${Size}px` }}
          src={`${icon}`}
        />
      );
    } else if (
      typeof icon === "function" ||
      (typeof icon == "object" && !isValidElement(icon))
    ) {
      const IconComponent = icon as unknown as ComponentType<{
        className?: string;
        size?: string | number;
        style?: CSSProperties;
        fill?: string;
        color?: string;
      }>;
      return (
        <IconComponent
          fill={`${fillColor}`}
          style={{ color: `${Color}` }}
          size={`${Size ? Size : 10}rem`}
        />
      );
    } else {
      console.log("another icon type");
    }
  } else {
    console.log("icon not available");
  }
};

type NoBGText=Omit<textItemsData,"BGcolor" | "TextColor">

type FSSAI={
  Logo:{icon:Iconsprops,BGcolor:string,fillcolor:string,size:number,color:string},
  Heading:NoBGText,
  Desc:NoBGText
}

function DarkredBTN(props: DarkBrownButton) {
  return (
    <div
      style={{
        backgroundColor: `${props.BGcolor ? props.BGcolor : Tokens.colors.OrangeLight}`,
      }}
      className={`FindFood flex ${Tokens.size.Paragraph}  gap-2 text-white  justify-center items-center py-2 rounded-md`}
    >
      {" "}
      {props.text}{" "}
      {rendericon(
        props.icon?.Data.icon,
        props.icon?.Data.Size,
        props.icon?.Data.Color,
      )}{" "}
    </div>
  );
}

const DiningEcosystemCardData = (props: DiningEcosystemCard) => {
  return (
    <>
      <div className="p-4 bg-white RestaurantAndHome rounded-3xl ">
        <div className="flex items-center justify-between title">
          <div
            className={`Topic w-fit ${Tokens.size.TinyWord} px-4 py-1 rounded-2xl`}
            style={{
              backgroundColor: `${props.title.titleData.BGColor}`,
              color: `${props.title.titleData.textColor}`,
            }}
          >
            {props.title.titleData.text}
          </div>
          {/* <img src={`${props.titleicon}`} alt="Shop" className={`w-4 h-4`} /> */}
          {rendericon(
            props.title.titleData.icon.Data.icon,
            props.title.titleData.icon.Data.Size,
            props.title.titleData.icon.Data.Color,
          )}
        </div>

        <div className="leading-5 Heading">
          <div className={`Head ${Tokens.size.Heading3} font-bold `}>
            {props.headingandDesc.Heading.Heading}
          </div>
          <div className={`desc ${Tokens.size.TinyWord}`}>
            {props.headingandDesc.Heading.desc}
          </div>
          <div
            className={`flex additionalFeatures p-2 rounded-md gap-1 my-3`}
            style={{ backgroundColor: `${Tokens.colors.LightGray}` }}
          >
            {/* <Flame size={"1rem"} color={`${Tokens.colors.OrangeLight}`}/> */}
            {rendericon(
              props.quote.QuoteData.QuoteIcon.Data.icon,
              props.quote.QuoteData.QuoteIcon.Data.Size,
              props.quote.QuoteData.QuoteIcon.Data.Color,
            )}
            <div className={`Desc ${Tokens.size.TinyWord} font-bold`}>
              {props.quote.QuoteData.Quotetitle}
            </div>
          </div>
          <img
            src={`${props.ImagSRC}`}
            className="w-full bg-cover aspect-video rounded-xl"
            alt=""
          />
          <div className="pt-4 BrowseRestaurants">
            <DarkredBTN
              BGcolor={props.BTNtext.BTNData.BTNIcon.BTNBGcolor}
              icon={{
                Data: {
                  icon: props.BTNtext.BTNData.BTNIcon.Data.icon,
                  Size: 1,
                  Color: "white",
                },
              }}
              text={`${props.BTNtext.BTNData.BTNtext}`}
            />
          </div>
        </div>
      </div>
    </>
  );
};

function SearchMeal() {
  const placeholderText = "Search butter chicken, thali, or chef name...";
  return (
    <>
      <div className="px-4 py-7">
        <span className="verifiedRestaurant flex gap-2 items-center justify-center w-fit bg-green-200 text-[#236B3E] text-sm px-3 py-1 my-4 rounded-2xl">
          <BadgeCheck size={"1rem"} /> Verified Restaurants & Authentic Home
          Chefs
        </span>
        <h1
          className={`${Tokens.size.Heading1} font-bold leading-[1.1] [word-spacing:-0.10em] tracking-tighter`}
        >
          Fresh Flavors From Local Kitchens to Your Table
        </h1>
        <p
          style={{ color: `${Tokens.colors.ParaColor}` }}
          className={` ${Tokens.size.Paragraph} py-3`}
        >
          Order signature restaurant classics or wholesome home-cooked meals
          from trusted neighborhood chefs.
        </p>

        <div className="flex flex-col gap-3 p-2 m-2 bg-white Search rounded-xl">
          <div
            style={{ backgroundColor: `${Tokens.colors.MainCream}` }}
            className={`LocationData rounded-lg pl-2 flex items-center gap-2 `}
          >
            <div className="mapLogo ">
              <MapPin
                size={"1rem"}
                style={{ color: `${Tokens.colors.MainRed}` }}
                className={``}
              />
            </div>

            <div className={`Maplocation flex flex-col `}>
              <span
                style={{ color: `${Tokens.colors.MainRed}` }}
                className={`${Tokens.size.TinyWord}`}
              >
                Location
              </span>
              <span className="text-sm font-medium">Ludhiana,Punjab</span>
            </div>
          </div>

          <div className="flex gap-2 SearchInput">
            <div className="SearchIcon">
              <Search size={"1rem"} color={`${Tokens.colors.ParaColor}`} />
            </div>

            <input
              className={`SearchData outline-none ${Tokens.size.TinyWord} `}
              size={placeholderText.length}
              type="text"
              placeholder={`${placeholderText}`}
              name=""
              id=""
            />
          </div>

          <DarkredBTN
            icon={{ Data: { icon: ArrowRight, Size: 1, Color: "white" } }}
            text={"Find Food"}
          />
        </div>

        <div
          className={`PopularSearches flex ${Tokens.size.TinyWord} w-full gap-10`}
        >
          <div
            style={{ color: `${Tokens.colors.MainRed}` }}
            className={`Heading  whitespace-nowrap shrink-0`}
          >
            Popular searches:
          </div>
          <ul className="flex justify-around flex-1 min-w-0 Items ">
            <li>Dal Makhni</li>
            <li>Satvik Tiffin</li>
            <li>Tandoori Naan</li>
            <li>Paneer Tikka</li>
          </ul>
        </div>
      </div>
    </>
  );
}

export function DiningEcosystem() {
  return (
    <>
      <div
        style={{ backgroundColor: `${Tokens.colors.LightGray}` }}
        className={`px-4 pb-20`}
      >
        <div className="pb-8 Heading">
          <div
            className={`Title ${Tokens.size.TinyWord} font-bold`}
            style={{ color: `${Tokens.colors.MainRed}` }}
          >
            Curated Dining Ecosystem
          </div>
          <div className={`Heading ${Tokens.size.Heading2} font-bold`}>
            Two Distinct Culinary Worlds, One Platform
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <DiningEcosystemCardData
            title={{
              titleData: {
                text: "Fast Kitchen Dispatch",
                textColor: "#6B3700",
                BGColor: "#FFDCC3",
                icon: { Data: { icon: Shop, Size: 20 } },
              },
            }}
            ImagSRC={
              "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            }
            headingandDesc={{
              Heading: {
                Heading: "Neighborhood Restaurants",
                desc: "Explore top-rated local restaurants with verified reviews and full menus.",
              },
            }}
            quote={{
              QuoteData: {
                Quotetitle:
                  "Tandoor specialties, multi-cuisine dining, quick 30-min delivery.",
                QuoteIcon: {
                  Data: {
                    icon: Flame,
                    Size: 1,
                    Color: `${Tokens.colors.OrangeLight}`,
                  },
                },
              },
            }}
            BTNtext={{
              BTNData: {
                BTNtext: "Browse Restaurants",
                BTNIcon: {
                  Data: { icon: Utensils, Size: 20, Color: "#228B22" },
                },
              },
            }}
          />

          <DiningEcosystemCardData
            title={{
              titleData: {
                text: "Handcrafted Ghar Ka Khana",
                textColor: "#005229",
                BGColor: "#A9F3BA",
                icon: { Data: { icon: Soup, Size: 1, Color: "#005229" } },
              },
            }}
            ImagSRC={
              "https://images.unsplash.com/photo-1767121947913-a310610e8f2c?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            }
            headingandDesc={{
              Heading: {
                Heading: "Home Chef Kitchens",
                desc: "Enjoy hygienic, home-cooked daily tiffins and regional dishes made fresh.",
              },
            }}
            quote={{
              QuoteData: {
                Quotetitle:
                  "Limited daily batches, stone-ground masalas, FSSAI registered homes.",
                QuoteIcon: {
                  Data: { icon: Sprout, Size: 1, Color: `#005229` },
                },
              },
            }}
            BTNtext={{
              BTNData: {
                BTNtext: "Meet Home Chefs",
                BTNIcon: {
                  Data: { icon: Heart, Size: 20, Color: "#228B22" },
                  BTNBGcolor: `#236B3E`,
                },
              },
            }}
          />
        </div>
      </div>
    </>
  );
}

function PureVeg(props: CombineData) {
  return (
    <>
      <div className={`flex items-center justify-center h-8 gap-2 px-2 rounded-md bg-white PureVeg border-2 border-gray-200`}>
        <PureVegIcon
          Fillcolor={""}
          TextFirst={props.TextFirst}
          IconSize={18}
          color={"#6E3900"}
        />

        <div
          className={`font-bold text-green-700 text-[12px] ${props.TextFirst ? "order-1" : "order2"}`}
        >
          {props.Text}
        </div>
      </div>
    </>
  );
}

function IconDataWithOrder(props: CombineData) {
  return (
    <>
      <div
        style={{ backgroundColor: `${props.Bgcolor}` }}
        className={`PureVeg flex gap-2  items-center justify-center p-2 rounded-md`}
      >
        <div
        style={{color:`${props.TextColor}`}}  className={`font-bold  text-[${props.TextSize}px] tracking-[2px] ${props.TextFirst ? "order-1" : "order-2"}`}
        >
         {props.Text}
        </div>

        {/* <Star size={"0.9rem"} color='#6E3900' fill=''/> */}
        <div className={`${props.TextFirst ? "order-2" : "order-1"}`}>
          {rendericon(
            props.PureVegIcon,
            props.IconSize,
            props.IconsColor,
            props.fillColor,
          )}
        </div>
      </div>
    </>
  );
}

function PureVEG(props: isVegOrNonVeg) {
  return (
    <>
      <div className="w-full flex  flex-col   rounded-2xl  bg-red-500  relative overflow-hidden aspect-[10/6]">
        <div className="Top h-[50%] w-full  relative overflow-hidden">
          <div className="absolute z-10 w-fit top-4 left-4">
            <PureVeg
              Text={props.PureVeg.Text}
              TextSize={props.PureVeg.TextSize}
              TextColor={""}
              PureVegIcon={""}
              Bgcolor={props.PureVeg.Bgcolor}
              TextFirst={props.PureVeg.TextFirst}
              IconSize={props.PureVeg.IconSize}
            />
          </div>

          <div className="absolute z-10 w-fit top-4 right-4">
            <IconDataWithOrder
              PureVegIcon={props.Rating.PureVegIcon}
              fillColor={props.Rating.fillColor}
              Bgcolor={props.Rating.Bgcolor}
              IconSize={props.Rating.IconSize}
              IconsColor={props.Rating.IconsColor}
              TextFirst={props.Rating.TextFirst}
              Text={props.Rating.Text}
              TextSize={props.Rating.TextSize}
              TextColor={props.Rating.TextColor}
            />
          </div>

          <img
            className="w-full h-full transition-all duration-700 hover:scale-110"
            src={`${props.BGImage}`}
            alt=""
          />
        </div>
        <div className="Bottom w-full h-[50%] bg-white  p-4">
          <div className="flex justify-between ChefOrHomeDetails">
            <div style={{backgroundColor:`${props.FromPlace.BGcolor}`}} className={`Fromplace text-[${props.FromPlace.TextSize}px]  w-fit text-[${props.FromPlace.TextColor}] px-3 py-1 rounded-2xl`}>
             {props.FromPlace.Text}
            </div>
            <div className={`PlaceName py-1 text-[${props.FromPlace.TextSize}px]`}>  {props.PlaceName.Text}</div>
          </div>

          <div className="TitleAndDesc">
            <div className={`title text-[${props.Dishtitle.TextSize}px] font-bold`}>
              {props.Dishtitle.Text}
            </div>
            <div className={`Desc text-[${props.DishDesc.TextSize}px]`}>
             {props.DishDesc.Text}
            </div>
          </div>

          <div className="flex items-end justify-between mt-5 addToCart">
            <div className="Price leading-[20px]">
              <div className={`title text-[${props.PriceComment.TextSize}px] text-[${props.PriceComment.TextColor}] `}>
                {props.PriceComment.Text}
              </div>
              <div style={{fontSize:`${props.Price.TextSize}px`}} className="font-semibold priceInINR">₹{props.Price.Price}</div>
            </div>

            <div
              className={`addToCart  flex justify-between w-fit gap-2   text-white py-2 px-4 rounded-md font-bold text-[10px] `}
              style={{ backgroundColor: `${Tokens.colors.OrangeLight}` }}
            >
              <div className="add">+</div>
              <div className="AddtoCart ">Add to Cart</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function DailySelection() {
  type MealCategory = "All" | "Pure Veg" | "Home Tiffins" | "Chef Specials";
  const [mealCategory, setmealCategory] = useState<MealCategory>("All");
  const category: MealCategory[] = [
    "All",
    "Pure Veg",
    "Home Tiffins",
    "Chef Specials",
  ];
  return (
    <>
      <div className={`flex flex-col gap-1 bg-[#FAF2EE] px-4`}>
        <h1
          style={{ color: `${Tokens.colors.MainRed}` }}
          className={`font-semibold  `}
        >
          Daily Selections
        </h1>
        <div className={`${Tokens.size.Heading2} font-bold`}>
          Curated Neighborhood Favorites
        </div>

        <div className={`desc ${Tokens.size.Paragraph} `}>
          Hand-selected dishes prepared fresh with premium ingredients.
        </div>
        <ul
          className={`DailySectionsCategories flex gap-2 ${Tokens.size.Paragraph} my-4`}
        >
          {category.map((ite) => (
            <li
              className={`${mealCategory == ite ? `text-white` : ``} px-5 py-1 rounded-3xl`}
              style={{
                backgroundColor: `${mealCategory == ite ? `${Tokens.colors.MainRed}` : `white `}`,
              }}
              onClick={() => {
                setmealCategory(ite);
              }}
            >
              {ite}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-5 px-4 DifferThali">
        
     <PureVEG
        PureVeg={{
          Text: "Pure Veg",
          TextSize: 10,
          TextColor: "",
          PureVegIcon: "",
          Bgcolor: "",
          TextFirst: false,
          IconSize: 1,
        }}
        Rating={{
          PureVegIcon: Star,
          fillColor: "#6E3900",
          Bgcolor: "#FFDCC3",
          IconSize: 0.9,
          IconsColor: "#6E3900",
          TextFirst: true,
          Text: " 4.0",
          TextSize: 12,
          TextColor: "#6E3900",
        }}
        BGImage={
          "https://imgs.search.brave.com/Dlg4B0_1v5dItWCpSzfvxofkNDPF9bK4WeOFbaD4RVo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTAv/NDQ4LzIxNS9zbWFs/bC9hLXRyYWRpdGlv/bmFsLWluZGlhbi10/aGFsaS13aXRoLWEt/dmFyaWV0eS1vZi1j/dXJyaWVzLWFuZC1y/aWNlLWZyZWUtcGhv/dG8uanBn"
        }
        FromPlace={{
          Text: "Home Chef",
          TextSize: 10,
          TextColor: "#15803D",
          BGcolor: "#BBF7D0",
        }}
        PlaceName={{
          Text: "Amrit's Home Kitchen",
          TextSize: 12,
        }}
        Dishtitle={{
          Text: " Special Ghar Ki Thali",
          TextSize: 20,
        }}
        DishDesc={{
          Text: " Fresh phulkas, dal makhani, paneer sabzi, aromatic basmati rice, and mint raita.",
          TextSize: 12,
        }}
        PriceComment={{
          Text: "Price per thali",
          TextSize: 10,
          TextColor: "#8E706A",
        }}
        Price={{
          Price: 140,
          TextSize: 24,
          BGcolor: "#BBF7D0",
        }}
      />

  <PureVEG
        PureVeg={{
          Text: "Pure Veg",
          TextSize: 10,
          TextColor: "",
          PureVegIcon: "",
          Bgcolor: "",
          TextFirst: false,
          IconSize: 1,
        }}
        Rating={{
          PureVegIcon: Star,
          fillColor: "#6E3900",
          Bgcolor: "#FFDCC3",
          IconSize: 0.9,
          IconsColor: "#6E3900",
          TextFirst: true,
          Text: " 4.0",
          TextSize: 12,
          TextColor: "#6E3900",
        }}
        BGImage={
          "https://imgs.search.brave.com/cL_5pkU837tWxW9Ai1MLRtGnf6llU5wUhkldAWGW_-w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzEzLzU2LzcyLzEy/LzM2MF9GXzEzNTY3/MjEyMjZfcmczMmd0/emlVV09ib0dYTzNE/Rk5HRVpUcVYzVURz/UTAuanBn"
        }
        FromPlace={{
          Text: "Restaurant",
          TextSize: 10,
          TextColor: "#15803D",
          BGcolor: "#FFDCC3",
        }}
        PlaceName={{
          Text: "The Royal Tandoor",
          TextSize: 12,
        }}
        Dishtitle={{
          Text: "Paneer Tikka Masala",
          TextSize: 20,
        }}
        DishDesc={{
          Text: "Charcoal-grilled cottage cheese cubes simmered in a spiced tomato cream gravy.",
          TextSize: 12,
        }}
        PriceComment={{
          Text: "Full portion",
          TextSize: 10,
          TextColor: "#8E706A",
        }}
        Price={{
          Price: 260,
          TextSize: 24,
          BGcolor: "#BBF7D0",
        }}
      />
        
      </div>

 

    </>
  );
}

export function FSSAI(props:FSSAI){
  return(
    <>
    <div className="flex items-center justify-start h-20 gap-3 bg-white pl-7 rounded-xl FSSAIcontainer ">
      
      <div className="p-3 h-fit w-fit Logo rounded-xl" style={{backgroundColor:`${props.Logo.BGcolor}`}}>
        {rendericon(props.Logo.icon,2,props.Logo.fillcolor,props.Logo.color)}
      </div>

      <div className="flex flex-col HeadAndDes ">
        <div className="font-semibold Heading" style={{fontSize:`${props.Heading.TextSize}px`}}>
          {props.Heading.Text}
        </div>
        <div className="Desc" style={{fontSize:`${props.Desc.TextSize}px`}}>
          {props.Desc.Text}
        </div>
      </div>
      
    </div>
    </>
  )
}

export function FssaiVerified() {
  return (
    <>
    <div className="flex flex-col w-full gap-5 px-4 pt-10 mt-3 FSSAI" style={{backgroundColor:`#FFF8F5`}}>
      
      <FSSAI
        Logo={{icon:ShieldCheck,BGcolor:"#BBF7D0",fillcolor:"#BBF7D0",size:2,color:"#236B3E"}}
  Heading={{Text:"FSSAI & Kitchen Verified",TextSize:17}}
  Desc={{Text:"Every restaurant and home kitchen is officially inspected and food-safety certified.",TextSize:12}}
      />

      <FSSAI
        Logo={{icon:Leaf,BGcolor:"#FFDAD2",fillcolor:"#FFDAD2",size:2,color:"#A52504"}}
  Heading={{Text:"Clear Veg & Allergen Tags",TextSize:17}}
  Desc={{Text:"Strict separation of cookware with unambiguous green and red dietary markings.",TextSize:12}}
      />

            <FSSAI
        Logo={{icon:Moped ,BGcolor:"#FFDCC3",fillcolor:"#FFDCC3",size:2,color:"#854600"}}
  Heading={{Text:"Live Kitchen-to-Door Tracking",TextSize:17}}
  Desc={{Text:"Real-time telemetry showing live preparation stages and contactless delivery dispatch.",TextSize:12}}
      />
      
    </div>
    </>
  )
}

export function PartnerDineconnect() {
  return <h1>Register as partner</h1>;
}

const Main = () => {
  const { isMobile, isTablet, isDesktop } = useDevice();

  return (
    <div className="flex flex-col justify-between h-auto bg-[#FAF2EE]  ">
      <SearchMeal />
      <DiningEcosystem />
      <DailySelection />
      <FssaiVerified />
      <PartnerDineconnect />
    </div>
  );
};

export default Main;

//search
//two dining ecosystem
//daily selection
//FSSAI
//Register as partner
