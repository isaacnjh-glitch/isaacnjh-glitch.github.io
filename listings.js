/*
  ==========================================================
  SITE SETTINGS + LISTINGS — edit this file to update the site
  ==========================================================
*/

const SITE = {
  // Your mobile number in international format, digits only (used for WhatsApp + call buttons)
  phone: "6583886694",
  phoneDisplay: "+65 8388 6694",
  email: "isaacnjh@gmail.com",

  // Optional: paste a Formspree endpoint (https://formspree.io) to receive enquiries by email
  // without the visitor's email app opening. Leave "" to use the email/WhatsApp fallback.
  formEndpoint: "",

  propertyGuruProfile: "https://www.propertyguru.com.sg/agent/isaac-ng-621059",
};

/*
  LISTINGS
  type:   "sale" or "rent"
  beds / baths: numbers, or null to hide
  image:  a URL or a local file such as "images/twin-waterfalls.jpg"
  link:   where "View listing" goes
*/
const LISTINGS = [
  {
    type: "sale",
    name: "Lake Life",
    address: "2 Tao Ching Road",
    area: "Boon Lay / Jurong / Tuas",
    price: "S$1,950,000",
    beds: 4, baths: 3,
    category: "Condominium",
    image: "https://sg1-cdn.pgimgs.com/listing/500276954/UPHO.161742033.V550.jpg",
    link: "https://www.propertyguru.com.sg/listing/for-sale-lake-life-500276954",
  },
  {
    type: "sale",
    name: "Twin Waterfalls",
    address: "122 Punggol Walk",
    area: "Hougang / Punggol / Sengkang",
    price: "S$1,708,000",
    beds: 3, baths: 2,
    category: "Condominium",
    image: "https://sg1-cdn.pgimgs.com/listing/500287844/UPHO.161873713.V550.jpg",
    link: "https://www.propertyguru.com.sg/listing/for-sale-twin-waterfalls-500287844",
  },
  {
    type: "sale",
    name: "Sunny Grove",
    address: "5A Lorong 37 Geylang",
    area: "Eunos / Geylang / Paya Lebar",
    price: "S$1,518,000",
    beds: 3, baths: 2,
    category: "Condominium",
    image: "https://sg1-cdn.pgimgs.com/listing/500079033/UPHO.158963105.V550.jpg",
    link: "https://www.propertyguru.com.sg/listing/for-sale-sunny-grove-500079033",
  },
  {
    type: "sale",
    name: "109B Bidadari Park Drive",
    address: "109B Bidadari Park Drive",
    area: "Macpherson / Potong Pasir",
    price: "S$1,080,000",
    beds: 3, baths: 2,
    category: "HDB Flat",
    image: "https://sg1-cdn.pgimgs.com/listing/500296132/UPHO.161974109.V550.jpg",
    link: "https://www.propertyguru.com.sg/listing/hdb-for-sale-109b-bidadari-park-drive-500296132",
  },
  {
    type: "sale",
    name: "636B Punggol Drive",
    address: "636B Punggol Drive",
    area: "Hougang / Punggol / Sengkang",
    price: "S$650,000",
    beds: 3, baths: 2,
    category: "HDB Flat",
    image: "https://sg1-cdn.pgimgs.com/listing/500223690/UPHO.160970686.V550.jpg",
    link: "https://www.propertyguru.com.sg/listing/hdb-for-sale-636b-punggol-drive-500223690",
  },
  {
    type: "rent",
    name: "38 Beo Crescent",
    address: "38 Beo Crescent",
    area: "Alexandra / Commonwealth",
    price: "S$3,600 / mo",
    beds: 3, baths: 1,
    category: "HDB Flat",
    image: "https://sg1-cdn.pgimgs.com/listing/500232611/UPHO.161085261.V550.jpg",
    link: "https://www.propertyguru.com.sg/listing/hdb-for-rent-38-beo-crescent-500232611",
  },
  {
    type: "rent",
    name: "520 Serangoon North Ave 4",
    address: "520 Serangoon North Avenue 4",
    area: "Hougang / Punggol / Sengkang",
    price: "S$900 / mo",
    beds: null, baths: null,
    category: "HDB Flat",
    image: "https://sg1-cdn.pgimgs.com/listing/500294685/UPHO.161973908.V550.jpg",
    link: "https://www.propertyguru.com.sg/listing/hdb-for-rent-520-serangoon-north-avenue-4-500294685",
  },
];
