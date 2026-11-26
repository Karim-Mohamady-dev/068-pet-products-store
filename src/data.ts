export type Spec = { labelEn: string; labelAr: string; valueEn: string; valueAr: string }
export type Product = {
  id: string; category: string; icon: string; color: string; image: string; price: number; oldPrice?: number
  nameEn: string; nameAr: string; descEn: string; descAr: string
  rating: number; reviews: number; stock: number; badge?: string
  specs: Spec[]; extra?: Record<string, string>
}
export type Creator = {
  id: string; nameEn: string; nameAr: string; craftEn: string; craftAr: string
  cityEn: string; cityAr: string; bioEn: string; bioAr: string; icon: string; color: string
}
export const PRODUCTS: Product[] = [
  {
    "id": "p01",
    "category": "food",
    "icon": "Bone",
    "color": "#0E7C6B",
    "image": "https://images.pexels.com/photos/18168206/pexels-photo-18168206/free-photo-of-dog-dogs.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 749.37,
    "nameEn": "Salmon kibble for dogs",
    "nameAr": "طعام سلمون للكلاب",
    "descEn": "Salmon and rice kibble for adult dogs, 3 kg bag with added omega 3",
    "descAr": "طعام سلمون وأرز للكلاب البالغة، كيس 3 كجم مع أوميجا 3",
    "rating": 4.8,
    "reviews": 187,
    "stock": 18,
    "specs": [
      {
        "labelEn": "Weight",
        "labelAr": "الوزن",
        "valueEn": "3 kg",
        "valueAr": "3 كجم"
      },
      {
        "labelEn": "Age",
        "labelAr": "العمر",
        "valueEn": "Adult",
        "valueAr": "بالغ"
      },
      {
        "labelEn": "Protein",
        "labelAr": "البروتين",
        "valueEn": "26%",
        "valueAr": "26%"
      },
      {
        "labelEn": "For",
        "labelAr": "يناسب",
        "valueEn": "Dogs",
        "valueAr": "الكلاب"
      }
    ],
    "badge": "best",
    "extra": {
      "pet": "dog"
    }
  },
  {
    "id": "p02",
    "category": "toys",
    "icon": "Cat",
    "color": "#E8762D",
    "image": "https://images.pexels.com/photos/32557420/pexels-photo-32557420/free-photo-of-adorable-black-and-white-cat-sitting-indoors.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 199.63,
    "nameEn": "Catnip mouse toy",
    "nameAr": "لعبة فأر بالنعناع البري",
    "descEn": "A soft mouse toy filled with catnip that keeps cats playing for hours",
    "descAr": "لعبة فأر ناعمة محشوة بالنعناع البري تُبقي القطط تلعب لساعات",
    "rating": 4.6,
    "reviews": 243,
    "stock": 26,
    "specs": [
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Plush, catnip",
        "valueAr": "قطيفة، نعناع بري"
      },
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "12 cm",
        "valueAr": "12 سم"
      },
      {
        "labelEn": "For",
        "labelAr": "يناسب",
        "valueEn": "Cats",
        "valueAr": "القطط"
      },
      {
        "labelEn": "Washable",
        "labelAr": "قابل للغسل",
        "valueEn": "Yes",
        "valueAr": "نعم"
      }
    ],
    "extra": {
      "pet": "cat"
    }
  },
  {
    "id": "p03",
    "category": "food",
    "icon": "Bird",
    "color": "#7A5C8A",
    "image": "https://images.pexels.com/photos/37383886/pexels-photo-37383886/free-photo-of-colorful-parrot-feeding-from-human-hand-in-garden.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 249.29,
    "nameEn": "Seed mix for birds",
    "nameAr": "خلطة بذور للطيور",
    "descEn": "A balanced seed mix with millet and sunflower for small cage birds",
    "descAr": "خلطة بذور متوازنة بالدخن وعباد الشمس لطيور الأقفاص الصغيرة",
    "rating": 4.5,
    "reviews": 98,
    "stock": 31,
    "specs": [
      {
        "labelEn": "Weight",
        "labelAr": "الوزن",
        "valueEn": "1 kg",
        "valueAr": "1 كجم"
      },
      {
        "labelEn": "Seeds",
        "labelAr": "البذور",
        "valueEn": "Millet, sunflower",
        "valueAr": "دخن، عباد الشمس"
      },
      {
        "labelEn": "For",
        "labelAr": "يناسب",
        "valueEn": "Small birds",
        "valueAr": "طيور صغيرة"
      },
      {
        "labelEn": "Added vitamins",
        "labelAr": "فيتامينات",
        "valueEn": "Yes",
        "valueAr": "نعم"
      }
    ],
    "badge": "new",
    "extra": {
      "pet": "bird"
    }
  },
  {
    "id": "p04",
    "category": "care",
    "icon": "Fish",
    "color": "#3E63DD",
    "image": "https://images.pexels.com/photos/18528201/pexels-photo-18528201/free-photo-of-a-large-aquarium-with-many-fish-swimming-in-it.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 549.71,
    "nameEn": "Aquarium filter 60L",
    "nameAr": "فلتر حوض 60 لتر",
    "descEn": "A quiet internal filter for aquariums up to 60 litres with sponge media",
    "descAr": "فلتر داخلي هادئ لأحواض حتى 60 لترًا مع إسفنجة ترشيح",
    "rating": 4.7,
    "reviews": 76,
    "stock": 14,
    "specs": [
      {
        "labelEn": "Capacity",
        "labelAr": "السعة",
        "valueEn": "Up to 60 L",
        "valueAr": "حتى 60 لترًا"
      },
      {
        "labelEn": "Power",
        "labelAr": "القدرة",
        "valueEn": "5 W",
        "valueAr": "5 واط"
      },
      {
        "labelEn": "Noise",
        "labelAr": "الضوضاء",
        "valueEn": "Quiet",
        "valueAr": "هادئ"
      },
      {
        "labelEn": "For",
        "labelAr": "يناسب",
        "valueEn": "Fish",
        "valueAr": "الأسماك"
      }
    ],
    "extra": {
      "pet": "fish"
    }
  },
  {
    "id": "p05",
    "category": "food",
    "icon": "Rabbit",
    "color": "#5F7A54",
    "image": "https://images.pexels.com/photos/27107874/pexels-photo-27107874/free-photo-of-portrait-of-a-golden-retriever-puppy.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 179.87,
    "nameEn": "Timothy hay for rabbits",
    "nameAr": "تبن تيموثي للأرانب",
    "descEn": "Fresh timothy hay in a 1 kg bag for rabbits and guinea pigs",
    "descAr": "تبن تيموثي طازج في كيس 1 كجم للأرانب وخنازير غينيا",
    "rating": 4.8,
    "reviews": 154,
    "stock": 29,
    "specs": [
      {
        "labelEn": "Weight",
        "labelAr": "الوزن",
        "valueEn": "1 kg",
        "valueAr": "1 كجم"
      },
      {
        "labelEn": "Cut",
        "labelAr": "القطع",
        "valueEn": "Second cut",
        "valueAr": "قطع ثانٍ"
      },
      {
        "labelEn": "For",
        "labelAr": "يناسب",
        "valueEn": "Rabbits, guinea pigs",
        "valueAr": "أرانب، خنازير غينيا"
      },
      {
        "labelEn": "Dust free",
        "labelAr": "خالٍ من الغبار",
        "valueEn": "Yes",
        "valueAr": "نعم"
      }
    ],
    "badge": "best",
    "extra": {
      "pet": "small"
    }
  },
  {
    "id": "p06",
    "category": "beds",
    "icon": "Dog",
    "color": "#0E7C6B",
    "image": "https://images.pexels.com/photos/20680840/pexels-photo-20680840/free-photo-of-white-puppy-dog.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 1199.13,
    "nameEn": "Orthopedic dog bed",
    "nameAr": "سرير كلاب طبي",
    "descEn": "A memory foam dog bed with a washable cover for older dogs and big breeds",
    "descAr": "سرير كلاب بإسفنج ذاكرة وغطاء قابل للغسل للكلاب الكبيرة وكبار السن",
    "rating": 4.9,
    "reviews": 88,
    "stock": 9,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "90 x 70 cm",
        "valueAr": "90 × 70 سم"
      },
      {
        "labelEn": "Foam",
        "labelAr": "الإسفنج",
        "valueEn": "Memory foam",
        "valueAr": "إسفنج ذاكرة"
      },
      {
        "labelEn": "Cover",
        "labelAr": "الغطاء",
        "valueEn": "Washable",
        "valueAr": "قابل للغسل"
      },
      {
        "labelEn": "For",
        "labelAr": "يناسب",
        "valueEn": "Dogs",
        "valueAr": "الكلاب"
      }
    ],
    "oldPrice": 1499.0,
    "badge": "sale",
    "extra": {
      "pet": "dog"
    }
  },
  {
    "id": "p07",
    "category": "care",
    "icon": "PawPrint",
    "color": "#E8762D",
    "image": "https://images.pexels.com/photos/144608/pexels-photo-144608.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 299.41,
    "nameEn": "Oatmeal pet shampoo",
    "nameAr": "شامبو شوفان للحيوانات",
    "descEn": "A gentle oatmeal shampoo for dogs and cats with sensitive skin",
    "descAr": "شامبو شوفان لطيف للكلاب والقطط ذات البشرة الحساسة",
    "rating": 4.6,
    "reviews": 176,
    "stock": 22,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "الحجم",
        "valueEn": "500 ml",
        "valueAr": "500 مل"
      },
      {
        "labelEn": "Skin",
        "labelAr": "البشرة",
        "valueEn": "Sensitive",
        "valueAr": "حساسة"
      },
      {
        "labelEn": "Scent",
        "labelAr": "الرائحة",
        "valueEn": "Oatmeal",
        "valueAr": "شوفان"
      },
      {
        "labelEn": "For",
        "labelAr": "يناسب",
        "valueEn": "Dogs, cats",
        "valueAr": "كلاب، قطط"
      }
    ],
    "extra": {
      "pet": "dog"
    }
  },
  {
    "id": "p08",
    "category": "toys",
    "icon": "Bird",
    "color": "#7A5C8A",
    "image": "https://images.pexels.com/photos/33585484/pexels-photo-33585484/free-photo-of-relaxed-gray-tabby-cat-lounging-by-the-window.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 349.59,
    "nameEn": "Feather wand toy",
    "nameAr": "لعبة عصا الريش",
    "descEn": "A feather wand with a bell that brings out the hunter in every cat",
    "descAr": "لعبة عصا ريش مع جرس تُخرج الصياد في كل قطة",
    "rating": 4.5,
    "reviews": 201,
    "stock": 17,
    "specs": [
      {
        "labelEn": "Length",
        "labelAr": "الطول",
        "valueEn": "60 cm",
        "valueAr": "60 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Feather, wood",
        "valueAr": "ريش، خشب"
      },
      {
        "labelEn": "For",
        "labelAr": "يناسب",
        "valueEn": "Cats",
        "valueAr": "القطط"
      },
      {
        "labelEn": "Bell",
        "labelAr": "الجرس",
        "valueEn": "Included",
        "valueAr": "مرفق"
      }
    ],
    "badge": "new",
    "extra": {
      "pet": "cat"
    }
  },
  {
    "id": "p09",
    "category": "toys",
    "icon": "Bone",
    "color": "#0E7C6B",
    "image": "https://images.pexels.com/photos/32113856/pexels-photo-32113856/free-photo-of-adorable-jack-russell-terrier-puppy-outdoors.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 249.11,
    "nameEn": "Natural chew bone",
    "nameAr": "عظمة مضغ طبيعية",
    "descEn": "A long lasting natural chew that helps clean teeth and keeps dogs busy",
    "descAr": "عظمة مضغ طبيعية طويلة الأمد تساعد على تنظيف الأسنان وتُشغل الكلاب",
    "rating": 4.4,
    "reviews": 132,
    "stock": 35,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "الحجم",
        "valueEn": "Medium",
        "valueAr": "متوسط"
      },
      {
        "labelEn": "For",
        "labelAr": "يناسب",
        "valueEn": "Dogs",
        "valueAr": "الكلاب"
      },
      {
        "labelEn": "Dental",
        "labelAr": "للأسنان",
        "valueEn": "Helps clean teeth",
        "valueAr": "تساعد على تنظيف الأسنان"
      },
      {
        "labelEn": "Weight",
        "labelAr": "الوزن",
        "valueEn": "180 g",
        "valueAr": "180 جرامًا"
      }
    ],
    "extra": {
      "pet": "dog"
    }
  },
  {
    "id": "p10",
    "category": "accessories",
    "icon": "Fish",
    "color": "#3E63DD",
    "image": "https://images.pexels.com/photos/39040811/pexels-photo-39040811/free-photo-of-playful-tabby-cat-lounging-on-yellow-sofa.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 449.83,
    "nameEn": "Cat litter 10L",
    "nameAr": "رمل قطط 10 لتر",
    "descEn": "Clumping bentonite litter with low dust and a light lavender scent",
    "descAr": "رمل قطط بنتونيت متكتل قليل الغبار برائحة لافندر خفيفة",
    "rating": 4.7,
    "reviews": 289,
    "stock": 24,
    "specs": [
      {
        "labelEn": "Weight",
        "labelAr": "الوزن",
        "valueEn": "10 L",
        "valueAr": "10 لتر"
      },
      {
        "labelEn": "Type",
        "labelAr": "النوع",
        "valueEn": "Clumping",
        "valueAr": "متكتل"
      },
      {
        "labelEn": "Dust",
        "labelAr": "الغبار",
        "valueEn": "Low",
        "valueAr": "قليل"
      },
      {
        "labelEn": "For",
        "labelAr": "يناسب",
        "valueEn": "Cats",
        "valueAr": "القطط"
      }
    ],
    "badge": "best",
    "extra": {
      "pet": "cat"
    }
  },
  {
    "id": "p11",
    "category": "accessories",
    "icon": "Dog",
    "color": "#E8762D",
    "image": "https://images.pexels.com/photos/7256826/pexels-photo-7256826.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 399.27,
    "nameEn": "Reflective dog leash",
    "nameAr": "مقود كلاب عاكس",
    "descEn": "A 1.5 m reflective leash with a padded handle for evening walks",
    "descAr": "مقود عاكس بطول 1.5 متر بمقبض مبطن للمشي المسائي",
    "rating": 4.6,
    "reviews": 117,
    "stock": 19,
    "specs": [
      {
        "labelEn": "Length",
        "labelAr": "الطول",
        "valueEn": "1.5 m",
        "valueAr": "1.5 متر"
      },
      {
        "labelEn": "Reflective",
        "labelAr": "عاكس",
        "valueEn": "Yes",
        "valueAr": "نعم"
      },
      {
        "labelEn": "Handle",
        "labelAr": "المقبض",
        "valueEn": "Padded",
        "valueAr": "مبطن"
      },
      {
        "labelEn": "For",
        "labelAr": "يناسب",
        "valueEn": "Dogs",
        "valueAr": "الكلاب"
      }
    ],
    "extra": {
      "pet": "dog"
    }
  },
  {
    "id": "p12",
    "category": "beds",
    "icon": "Rabbit",
    "color": "#5F7A54",
    "image": "https://images.pexels.com/photos/755834/pexels-photo-755834.jpeg?cs=tinysrgb&dpr=1&w=500",
    "price": 499.19,
    "nameEn": "Hideaway for small pets",
    "nameAr": "مخبأ للحيوانات الصغيرة",
    "descEn": "A soft hideaway house for rabbits and guinea pigs to rest and hide",
    "descAr": "بيت مخبأ ناعم للأرانب وخنازير غينيا للراحة والاختباء",
    "rating": 4.5,
    "reviews": 63,
    "stock": 13,
    "specs": [
      {
        "labelEn": "Size",
        "labelAr": "المقاس",
        "valueEn": "35 x 30 cm",
        "valueAr": "35 × 30 سم"
      },
      {
        "labelEn": "Material",
        "labelAr": "الخامة",
        "valueEn": "Fleece",
        "valueAr": "فليس"
      },
      {
        "labelEn": "Washable",
        "labelAr": "قابل للغسل",
        "valueEn": "Yes",
        "valueAr": "نعم"
      },
      {
        "labelEn": "For",
        "labelAr": "يناسب",
        "valueEn": "Small pets",
        "valueAr": "حيوانات صغيرة"
      }
    ],
    "badge": "new",
    "extra": {
      "pet": "small"
    }
  }
]
export const CATEGORIES = [
  {
    "id": "all",
    "en": "All",
    "ar": "الكل"
  },
  {
    "id": "food",
    "en": "Food",
    "ar": "طعام"
  },
  {
    "id": "toys",
    "en": "Toys",
    "ar": "ألعاب"
  },
  {
    "id": "care",
    "en": "Care",
    "ar": "عناية"
  },
  {
    "id": "beds",
    "en": "Beds",
    "ar": "أسرّة"
  },
  {
    "id": "accessories",
    "en": "Accessories",
    "ar": "إكسسوارات"
  }
]
export const CREATORS: Creator[] = []
export const BRANDS: string[] = []
