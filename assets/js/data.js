/* MIDNIGHT RECIPES — single source of truth for all recipe pages */
window.MIDNIGHT_SITE = {
  // Reviews are stored in Supabase and displayed publicly on the website.
  reviewsEnabled: true,
  aboutImages: {aboutMe: 'images/about/about-me.jpg',
    aboutRecipes: 'images/about/about-midnight-recipes.jpg'
  }
};

window.MIDNIGHT_RECIPES = [
  {
    slug:'chocolate-cream-comfort-pie', title:'Dark Chocolate Cream Comfort Pie', source:'Movie & TV', original:'JULIE & JULIA (2009)', dish:'Dark Chocolate Cream Pie', cuisine:'American', course:'Baking', courseDisplay:'Baking, Desserts', categories:['Baking','Desserts'], dateAdded:'2026-09-26', timeStamp:'11:20 PM',
    description: 'Homemade dark chocolate cream pie with a silky espresso-kissed custard filling and crisp graham cracker crust—inspired by Julie & Julia.',
    heroImage:'images/recipes/chocolate-cream-comfort-pie/hero.jpg',
    heroImageAlt: 'Dark chocolate cream pie topped with whipped cream and chocolate shavings, beside chunks of dark chocolate', recipeImage:'images/recipes/chocolate-cream-comfort-pie/recipe.jpg',
    recipeImageAlt: 'Whole dark chocolate cream pie with whipped cream and chocolate shavings, one slice removed, on a lace cloth',
    unitOverrides:{imperial:{'unsalted butter':'tbsp','unsalted butter melted':'tbsp'}},
    integerUnits:{metric:['unsweetened cocoa powder']},
    stepQuantityConversion:true,
    usCupFractions:true,
    scaleMinimums:{'salt|pinch':1},
    fixedStepPhotoCells:true,
    story:`This homemade chocolate cream pie features a rich, silky dark chocolate custard filling made with real chocolate, cocoa powder, and a hint of espresso, all nestled in a crisp graham cracker crust.

*Julie & Julia* (2009) reminded me of how comforting it can be to find certainty in the kitchen. Even on the most hectic days, there’s something reassuring about knowing that a few simple ingredients can come together to make something wonderful.

This pie is more than just a dessert. *Reine de Saba* (chocolate cake with sliced almonds) might be the most famous dessert from the film, but honestly, Julie’s whole emotional breakdown over making a chocolate cream pie is what totally spoke to me. No matter how messy or exhausting the day gets, the kitchen is always my favourite place to unwind.

It’s kind of funny, but the more tired I am, the more I actually want to bake late at night. There’s just something so comforting about tuning everything out and focusing on simple things—whisking milk, watching chocolate slowly melt, and just letting the night quiet down. Tonight, this pie was exactly what I needed. Rich, super chocolatey, and pure comfort in every bite.

The real secret here... Just use a dark chocolate that you’d happily eat straight out of the wrapper. It gives you this incredibly smooth, rich filling that isn’t crazy sweet. Plus, it’s one of those desserts people always get excited about—seeing friends take that first bite and smile makes all the late-night whisking 100% worth it!`,
    ingredientFile: [
  {
    name: "GRAHAM CRACKERS",
    tag: "THE CRUST FOUNDATION",
    details: [["Why It Matters", "Creates a lightly sweet, crisp crust that balances the rich chocolate filling."],
      ["Baked vs. Unbaked", "Baking helps the crust stay crisp, even after chilling overnight. An unbaked crust saves time but tends to be softer and more moist. If making the pie ahead, baking is worth the extra few minutes."],
      ["Substitute", "Digestive biscuits, chocolate wafers, Oreo-style cookies, or a store-bought pie crust. If using Oreo-style cookies, remove the filling first and adjust the butter as needed. The cookies already contain fat and sugar, so you may need less butter."]
    ]
  },
  {
    name: "DARK CHOCOLATE",
    tag: "THE STAR INGREDIENT",
    details: [["Why It Matters", "The heart of the pie. Choose chocolate you genuinely enjoy eating on its own."],
      ["Best Choice", "60–70% dark chocolate gives the filling deep chocolate flavour without making it too sweet."],
      ["A Little Splurge", "Baking chocolate works perfectly well, but why not treat yourself to something special? Toronto has great local chocolate makers, including SOMA and ChocoSol. This pie is a good excuse to use chocolate you really love."],
      ["Substitute", "Semi-sweet chocolate works well. If using sweeter chocolate, reduce the sugar by 20–30% from the original amount. Taste the filling before chilling and adjust to your preference."]
    ]
  },
  {
    name: "ESPRESSO POWDER",
    tag: "THE FLAVOUR BOOSTER",
    details: [["Why It Matters", "Deepens the chocolate flavour without making the filling taste strongly of coffee."],
      ["Substitute", "Instant coffee powder. Start with a small amount, since flavour and strength vary by brand."]
    ]
  },
  {
    name: "UNSWEETENED COCOA POWDER",
    tag: "THE CHOCOLATE DEEPENER",
    details: [["Why It Matters", "Adds a deeper, less sweet chocolate flavour that layers beautifully with dark chocolate."],
      ["Best Choice", "Dutch-process cocoa is a good fit for this creamy filling. Its lower acidity, darker colour, and smoother flavour complement the chocolate. Since this recipe does not rely on cocoa to activate baking soda, you can choose it for flavour and colour."],
      ["Substitute", "The same amount of natural unsweetened cocoa powder also works, though the flavour may be sharper and the colour lighter."],
      ["Midnight Fix", "Out of cocoa powder? You can try leaving it out and adding 20–30 g extra dark chocolate. This changes the balance of chocolate, fat, and starch, so the filling may set differently. Treat this as an adjustment to test rather than a guaranteed one-to-one replacement."]
    ]
  },
  {
    name: "WHOLE MILK",
    tag: "THE CREAMINESS BUILDER",
    details: [["Why It Matters", "Adds moisture and fat to help create a creamy chocolate filling."],
      ["Substitute", "2% milk can work, but the filling may be a little less rich. Try adding 1 tbsp extra butter when using 2% milk for a richer mouthfeel. This is an adjustment to test rather than a guaranteed replacement."]
    ]
  }
],
   ingredients:[
      {group:'GRAHAM CRACKER CRUST'},{amount:187.5,unit:'g',imperialAmount:1.5,imperialUnit:'cup',item:'Graham crackers, finely crushed'},
      {amount:76,unit:'g',imperialAmount:0.33,imperialUnit:'cup',item:'Unsalted butter, melted'},
      {group:'CHOCOLATE FILLING'},
      {amount:150,unit:'g',imperialAmount:1,imperialUnit:'cup',item:'Dark chocolate, chopped'},
      {amount:2,unit:'g',imperialAmount:1,imperialUnit:'tsp',item:'Espresso powder'},
      {amount:22,unit:'g',imperialAmount:4,imperialUnit:'tbsp',item:'Unsweetened cocoa powder'},
      {amount:72,unit:'g',imperialAmount:4,imperialUnit:'large',item:'Egg yolks'},
      {amount:75,unit:'g',imperialAmount:6,imperialUnit:'tbsp',item:'Granulated sugar'},
      {amount:32,unit:'g',imperialAmount:4,imperialUnit:'tbsp',item:'Cornstarch'},
      {amount:1,unit:'pinch',imperialAmount:1,imperialUnit:'pinch',item:'Salt'},
      {amount:500,unit:'ml',imperialAmount:2,imperialUnit:'cup',item:'Whole milk'},
      {amount:21,unit:'g',imperialAmount:1.5,imperialUnit:'tbsp',item:'Unsalted butter'},
      {group:'TOPPING (OPTIONAL)'},
      {amount:250,unit:'ml',imperialAmount:1,imperialUnit:'cup',item:'35% whipping cream'},
      {amount:38,unit:'g',imperialAmount:3,imperialUnit:'tbsp',item:'Granulated sugar'},
      {unit:'',item:'Cocoa powder, cacao nibs, or flaky sea salt, for finishing'}
    ],
    stats:{prep:'15 mins',cook:'15 mins',chill:'4 hrs',total:'4 hrs 30 min',serves:'6-8',pan:'9 inch / 23 cm pie dish',quiet:'⭐⭐⭐☆☆'},
    steps:[
      {number:'01',title:'CRUSH IT DOWN',clock:'11:20 PM',paragraphs:[
        'Preheat your oven to 175°C / 350°F.',
        'Crush {{qty:GRAHAM CRACKER CRUST::Graham crackers, finely crushed}} graham crackers finely.',
        '**Food Processor (Fastest):** Pulse for about 30 seconds.',
        '**Quiet Mode:** Seal in a zip-top bag and roll with a rolling pin—perfect for late-night baking.',
        'Add {{qty:GRAHAM CRACKER CRUST::Unsalted butter, melted}} melted butter to the crushed graham crackers and mix until the crumbs are evenly coated.',
        'Press the crumb mixture firmly into a 9 inch / 23 cm pie dish using the flat bottom of a cup.',
        'Bake for 8–10 mins. Let it cool.'
      ],stepNote:'**Midnight Shortcut:** Skip baking and freeze the crust while you make the filling.',stepImages:['images/recipes/chocolate-cream-comfort-pie/step-01-01.jpg','images/recipes/chocolate-cream-comfort-pie/step-01-02.jpg','images/recipes/chocolate-cream-comfort-pie/step-01-03.jpg'],
      stepImageAlts: [
    'Crushing graham crackers in a zip-top bag and rolling with a rolling pin',
    'Mixing butter and crushed crackers',
    'Pressing the crumb mixture into a pie dish'
  ]},
      {number:'02',
        stepImageAlts: ['Sugar, cornstarch, cocoa powder and espresso powder in a saucepan before whisking', 'Whisking the dry ingredients together in a saucepan', 'Milk poured over the dry mixture in the saucepan, not yet whisked smooth', 'Chocolate mixture whisked smooth in the saucepan'],title:'MAKE IT GLOSSY',clock:'12:20 AM',paragraphs:[
        'In a saucepan, whisk {{qty:CHOCOLATE FILLING::Granulated sugar}} sugar, {{qty:CHOCOLATE FILLING::Cornstarch}} cornstarch, {{qty:CHOCOLATE FILLING::Unsweetened cocoa powder}} cocoa powder, {{qty:CHOCOLATE FILLING::Espresso powder}} espresso powder, and {{qty:CHOCOLATE FILLING::Salt}} salt.',
        'Slowly pour in {{qty:CHOCOLATE FILLING::Whole milk}} whole milk, whisking thoroughly until completely smooth before turning on the heat.',
        'Cook over medium heat, whisking constantly until the mixture bubbles and thickens into a pudding-like consistency.',
          'It is thick enough when it coats the back of a spoon and a line drawn with your finger stays clear.',
        'Remove the pan from the heat.'
      ],stepImages:['images/recipes/chocolate-cream-comfort-pie/step-02-01.jpg','images/recipes/chocolate-cream-comfort-pie/step-02-02.jpg','images/recipes/chocolate-cream-comfort-pie/step-02-03.jpg','images/recipes/chocolate-cream-comfort-pie/step-02-04.jpg']},
      {number:'03',
        stepImageAlts: ['Egg yolks in a glass bowl with a spoonful of hot chocolate cream poured in', 'Whisking hot chocolate cream into the egg yolks to warm them gently', 'Chopped dark chocolate and a pat of butter on top of the chocolate custard', 'Smooth, glossy chocolate filling in the saucepan'],title:'MAKE IT SILKY',clock:'12:28 AM',paragraphs:[
        'In a separate bowl, whisk {{qty:Egg yolks}} egg yolks.',
        'Slowly whisk half of the hot chocolate cream into the yolks to warm them up, then pour the yolk mixture back into the pan.',
        'Return to low heat for 1 min, whisking constantly until thick and glossy.',
        'Remove from heat, then stir in {{qty:CHOCOLATE FILLING::Dark chocolate, chopped}} chopped dark chocolate and {{qty:CHOCOLATE FILLING::Unsalted butter}} butter until fully melted and smooth.'
      ],stepImages:['images/recipes/chocolate-cream-comfort-pie/step-03-01.jpg','images/recipes/chocolate-cream-comfort-pie/step-03-02.jpg','images/recipes/chocolate-cream-comfort-pie/step-03-03.jpg','images/recipes/chocolate-cream-comfort-pie/step-03-04.jpg']},
      {number:'04',
        stepImageAlts: ['Pouring warm chocolate filling into a graham cracker pie crust', 'Chocolate filling smoothed level in the graham cracker crust'],title:'POUR & WAIT',clock:'12:35 AM',paragraphs:[
        'Pour the warm chocolate filling into your chilled pie crust.',
        'Tap the pie dish gently on the counter 2–3 times to level the surface and release trapped air bubbles.',
        'Refrigerate for at least 4 hours. Overnight works best.'
      ],stepImages:['images/recipes/chocolate-cream-comfort-pie/step-04-01.jpg','images/recipes/chocolate-cream-comfort-pie/step-04-02.jpg']},
      {number:'05',
        stepImageAlts: ['Whipped cream in a glass bowl', 'Finished chocolate cream pie topped with whipped cream and chocolate shavings'],title:'WHIP IT LATE',clock:'Optional',paragraphs:[
        'Whip {{qty:TOPPING (optional)::35% whipping cream}} cold 35% whipping cream to soft peaks.',
        'Gradually add {{qty:TOPPING (optional)::Granulated sugar}} granulated sugar and whip until medium-firm peaks form.',
        'Dollop generously over the chilled pie and finish with cocoa powder, cacao nibs, or flaky sea salt.'
      ],stepImages:['images/recipes/chocolate-cream-comfort-pie/step-05-01.jpg','images/recipes/chocolate-cream-comfort-pie/step-05-02.jpg']}
    ],
    notes:[
      ['Recreating the Flavour','I use dark chocolate together with cocoa powder and a hint of espresso powder to take the filling beyond a simple cocoa base, creating a deeper and more layered chocolate flavour.'],
      ['Why I Temper the Egg Yolks','There are several ways to make custard. An experienced cook may be comfortable combining everything in the saucepan from the beginning, but I prefer to temper the egg yolks by gradually whisking in some of the hot chocolate mixture. It adds a step, but it gives me more control over how quickly the yolks warm up. I find it easier to take my time than to rush and risk ending up with bits of cooked egg in the filling.'],
      ["Don’t Forget the Corners",'Keep whisking and scrape the bottom and corners of the saucepan as the custard thickens. Mixture can collect in these spots and cook faster than the rest. I like using a silicone spatula to reach the corners, especially when the filling starts to get thick.']
    ],
    finePrint:{
      'BEST EATEN':'Tomorrow, after chilling thoroughly. The filling becomes firmer and the flavours settle overnight.',
      'MAKE AHEAD':'Yes. Prepare up to 1 day ahead. Add the whipped cream just before serving.',
      'STORAGE':'Refrigerate, covered, for up to 3 days.',
      'FREEZER':'Not applicable.',
      'REHEAT':'Not applicable.'
    },
    tags:['Movie & TV', 'Baking', 'Desserts', 'American', 'Chocolate', 'Dark Chocolate', 'Pie', 'Chocolate Cream Pie', 'Espresso', 'Graham Cracker Crust', 'Make Ahead', 'Holiday Staples'], mainIngredients:['Dark Chocolate', 'Cocoa Powder', 'Egg Yolks', 'Whole Milk', 'Graham Crackers'], usualsCategory:''
  },

  {
    slug:'addictive-spicy-taiwan-ground-pork',
    title:'Spicy Taiwan Ground Pork (Misen Style)',
    source:'Restaurant',
    original:'Misen 味仙, Nagoya, Japan',
    dish:'Misen-Style Taiwan Mince',
    cuisine:'Taiwan', cuisineSecondary:'Japanese',
    course:'Main Dishes',
    categories:['Main Dishes'],
    dateAdded:'2026-09-27',
    timeStamp:'11:14 PM',
    description:'Easy Misen-inspired spicy Taiwan ground pork (Taiwan ramen mince) with garlic, chili, and doubanjiang served over rice with a soft-boiled egg.',
    heroImage:'images/recipes/addictive-spicy-taiwan-ground-pork/hero.jpg',
    heroImageAlt: 'Spicy Taiwanese ground pork over rice with a soft-boiled egg in a gold-rimmed bowl, with dried red chilies beside it', recipeImage:'images/recipes/addictive-spicy-taiwan-ground-pork/recipe.jpg',
    recipeImageAlt: 'Overhead view of spicy Taiwanese ground pork over rice with a halved soft-boiled egg, with dried chilies beside the bowl',
    unitOverrides:{imperial:{'sesame oil':'tbsp','soy sauce':'tbsp','Shaoxing wine':'tbsp','doubanjiang':'tbsp','sugar':'tsp'}},
    stepQuantityConversion:true,
    usCupFractions:true,
    integerUnits:{metric:['sesame oil','sugar']},
    richTextNotes:true,
    story:`*Taiwan Ramen* (台湾ラーメン) at Misen (味仙) is absolute comfort food in my hometown, Nagoya, Japan. Despite the name, this fiery dish isn’t actually from Taiwan—the founder named it after his own Taiwanese heritage. It’s a true Nagoya original that evolved entirely in Japan, and the flavour is something you never really forget. Every time I go back home, I find myself drawn straight back to Misen, sitting at a noisy table surrounded by people happily sweating their way through a bowl.

What makes it so addictive isn’t just the heat—it’s that intense, punchy wallop of fresh chili and minced garlic seamlessly blended into rich, savoury pork fat. It’s crazy spicy, but there’s this deep, craveable umami underneath that keeps you reaching for the next bite before the last one even settles.

Tonight, I’m taking that iconic flavour and making the ground pork the star, serving it over hot rice with a rich soft-boiled egg. As you break the egg, the creamy, runny yolk flows into the spicy mince, perfectly cutting through the fiery punch and rounding out all those sharp garlic notes. It’s dangerous, intensely savoury, and so good it might just keep me up all night.`,
    ingredientFile:[
  {
    name:'GROUND PORK (REGULAR)',
    tag:'THE FLAVOUR FOUNDATION',
    details:[
      ['Why It Matters','The fat carries much of the dish’s flavour. As the pork renders, it absorbs the chili aroma and savoury compounds from the doubanjiang, creating a glossy coating that clings to the meat and rice.'],
      ['Best Choice','Look for ground pork with roughly 20–30% fat, often sold as regular rather than lean ground pork.'],
      ['Substitute','Ground chicken made with dark meat or ground turkey can work, but both are leaner. The result will still differ from pork cooked in its own fat.'],
      ['Midnight Fix','If the mince tastes dry because the pork is very lean, stir in a small splash of sesame or neutral oil at the end. Add a little at a time to keep the mince glossy rather than greasy.']
    ]
  },
  {
    name:'FRESH RED CHILI',
    tag:'THE HEAT & BRIGHTNESS',
    details:[
      ['Fresh vs. Dried','Dried chilies bring concentrated, rounded heat, while fresh red chilies add a brighter, sharper, fruitier punch. Their fresh chili character helps balance the savoury pork fat and fermented bean paste.'],
      ['Spice Adjustment','Finely chop the chili so it disperses throughout the mince. The inner ribs and surrounding membrane contain much of a chili’s capsaicin, so keeping them increases the heat. Remove some for a milder result. Seeds can carry capsaicin on their surfaces, but they are not the main source of heat.'],
      ['Substitute','For each fresh red chili, use 1 Fresno or mild red chili for a similar level of heat. Thai bird’s-eye chilies are much hotter, so use only ¼–½ chili. If using dried red chili flakes, start with ¼ tsp. You can also use ½–1 tsp of chili paste. Adjust the amount to taste.'],
      ['Storage','Refrigerate fresh chilies in a breathable bag or loosely wrapped. For longer storage, freeze whole or chopped chilies in an airtight freezer bag. They can be used straight from frozen in cooked dishes; thawing is not necessary. Frozen chilies will soften after thawing, so they are best used in stir-fries, sauces, and other cooked recipes.']
]
  },
  {
    name:'GARLIC',
    tag:'THE ADDICTIVE CORE',
    details:[
      ['Why It Matters','Garlic is one of the main aromatic foundations of this Misen-inspired mince. The generous amount gives the pork its punchy, unmistakable garlic aroma.'],
      ['Technique','Start the minced garlic in the cold pan with the oil and chili, then bring the heat up gently. Slow heating allows the garlic flavour to infuse the oil. Keep it pale to golden rather than dark brown, which can taste bitter. If it browns too quickly, lower the heat before continuing.'],
      ['Why Finely Minced','Finely minced garlic disperses throughout the meat and exposes more surface area to the oil, allowing its aroma to reach the whole pan instead of remaining in larger pieces.']
    ]
  },
  {
    name:'DOUBANJIANG (四川豆瓣酱 / 豆板醤)',
    tag:'THE UMAMI POWERHOUSE',
    details:[
      ['Flavour','Salty, fermented, savoury, and spicy, with deep umami and a distinctive red chili aroma. Brands and styles vary in heat, saltiness, texture, and sweetness.'],
      ['Why Fry It First','Frying doubanjiang briefly in the oil before adding the liquids helps release its chili colour and aroma while softening its raw fermented edge. Fry for about 30–45 seconds, stirring constantly, until fragrant without scorching.'],
      ['Substitute','Use the same amount of gochujang as doubanjiang, or mix 2 parts red chili paste with 1 part dark miso as an alternative.'],
      ['Midnight Fix','Gochujang is sweeter than doubanjiang, so taste the dish and add a small pinch of salt if needed. If using the chili paste and miso mixture, adjust the amount of chili paste to your preferred heat level. Remember that soy sauce, oyster sauce, and bouillon also add salt, so taste before adding any extra.']
    ]
  },
  {
    name:'GARLIC CHIVES (NIRA / 韮)',
    tag:'THE FRESH FINISH',
    details:[
      ['Flavour','Garlic chives add a fresh, sharp, garlicky flavour, a little crunch, and a vivid green finish that lifts the rich pork mince.'],
      ['When to Add','Cut the chives into 2 inch / 5 cm pieces and add them near the end. Toss for about 30–45 seconds—just long enough to soften them slightly while keeping their colour and fresh aroma.'],
      ['Substitute','Green onions (scallions) are an easy substitute. They are milder and less garlicky.'],
    ]
  }
],
ingredients:[
      {group:'TAIWAN MINCE'},
      {amount:454,unit:'g',imperialAmount:1,imperialUnit:'lb',item:'Ground pork (regular)'},
      {amount:20,unit:'g',imperialAmount:4,imperialUnit:'cloves',item:'Garlic, finely minced'},
      {minAmount:3,maxAmount:5,unit:'',item:'Fresh red chilies, finely minced, seeds included'},
      {amount:45,unit:'ml',imperialAmount:3,imperialUnit:'tbsp',item:'Sesame oil'},
      {amount:30,unit:'ml',imperialAmount:2,imperialUnit:'tbsp',item:'Soy sauce'},
      {amount:30,unit:'ml',imperialAmount:2,imperialUnit:'tbsp',item:'Shaoxing wine'},
      {amount:15,unit:'ml',imperialAmount:1,imperialUnit:'tbsp',item:'Doubanjiang'},
      {amount:10,unit:'ml',imperialAmount:2,imperialUnit:'tsp',item:'Oyster sauce'},
      {amount:10,unit:'ml',imperialAmount:2,imperialUnit:'tsp',item:'Gochujang'},
      {amount:4,unit:'g',imperialAmount:1,imperialUnit:'tsp',item:'Granulated sugar'},
      {amount:5,unit:'ml',imperialAmount:1,imperialUnit:'tsp',item:'Chicken bouillon powder'},
      {amount: 187.5,unit:'ml',imperialAmount:0.75,imperialUnit:'cup',item:'Water'},
      {amount:55,unit:'g',imperialAmount:1,imperialUnit:'small bunch',item:'Garlic chives or green onion, cut into 2 inch / 5 cm pieces'},
      {amount:5,unit:'ml',imperialAmount:1,imperialUnit:'tsp',item:'Sesame oil, for finishing'},
      {group:'TO SERVE'},
      {unit:'',item:'Steamed rice'},
      {unit:'',item:'Soft-boiled egg'}
    ],
    stats:{prep:'10 mins',cook:'20 mins',total:'30 mins',serves:'4',quiet:'⭐⭐⭐☆☆'},
    steps:[
      {number:'01',
        stepImageAlts: ['Four fresh red chilies on a wooden cutting board', 'Finely minced red chilies and garlic on a cutting board', 'Minced garlic and chilies gently cooking in oil in a frying pan'],title:'BUILD THE CHILI-GARLIC OIL',clock:'11:14 PM',paragraphs:[
        'Add {{qty:sesame oil}} sesame oil, minced {{qty:garlic}}, and {{qty:fresh red chilies}} finely minced fresh red chilies to a cold frying pan.',
        'Turn the heat to low and gently cook for 1–2 mins.',
        'Keep the garlic pale. You want the oil infused with garlic and chili, not burnt garlic.'
      ],stepImages:['images/recipes/addictive-spicy-taiwan-ground-pork/step-01-01.jpg','images/recipes/addictive-spicy-taiwan-ground-pork/step-01-02.jpg','images/recipes/addictive-spicy-taiwan-ground-pork/step-01-03.jpg']},
      {number:'02',
        stepImageAlts: ['Ground pork breaking apart and browning in the pan', 'Chili bean paste added to the browned ground pork'],title:'COOK THE PORK',clock:'11:17 PM',paragraphs:[
        'Increase the heat to medium-high and add {{qty:ground pork (regular)}} ground pork.',
        'Let the pork sit against the pan briefly so it develops some browned edges.',
        'Break it apart and continue cooking until deeply browned and the pork fat has rendered.',
        'Push the pork toward one side of the pan. Add {{qty:doubanjiang}} doubanjiang to the exposed oil.',
        'Fry the doubanjiang for 30–45 seconds, then mix it thoroughly into the pork.',
      ],stepImages:['images/recipes/addictive-spicy-taiwan-ground-pork/step-02-01.jpg','images/recipes/addictive-spicy-taiwan-ground-pork/step-02-02.jpg']},
      {number:'03',
        stepImageAlts: ['Ground pork simmering in a bubbling, reddish sauce', 'Braised ground pork with the sauce reduced to a thick, sticky glaze'],title:'BRAISE & REDUCE',clock:'11:22 PM',paragraphs:[
        'Add {{qty:Shaoxing wine}} Shaoxing wine and let it bubble for about 30 seconds.',
        'Add {{qty:soy sauce}} soy sauce, {{qty:oyster sauce}} oyster sauce, {{qty:gochujang}} gochujang, {{qty:Granulated Sugar}} sugar, {{qty:chicken bouillon powder}} chicken bouillon powder, and {{qty:water}} water.',
        'Stir everything together and bring to a simmer. Reduce the heat to low and simmer uncovered for 10–15 mins.',
        'Do not completely dry out the mince.',
        'The finished meat should be deeply coloured, glossy and intensely savoury, with a small amount of concentrated sauce and pork fat still coating the pan.'
      ],stepImages:['images/recipes/addictive-spicy-taiwan-ground-pork/step-03-01.jpg','images/recipes/addictive-spicy-taiwan-ground-pork/step-03-02.jpg']},
      {number:'04',
        stepImageAlts: ['Garlic chives scattered over the cooked ground pork', 'Garlic chives tossed through the pork until just wilted'],title:'FINISH WITH GARLIC CHIVES',clock:'11:34 PM',paragraphs:[
        'Add {{qty:garlic chives or green onion}} garlic chives.',
        'Toss over medium heat for 30–45 seconds.',
        'Turn off the heat. Add {{qty:sesame oil, for finishing}} sesame oil.',
      ],stepImages:['images/recipes/addictive-spicy-taiwan-ground-pork/step-04-01.jpg','images/recipes/addictive-spicy-taiwan-ground-pork/step-04-02.jpg']},
      {number:'05',
        stepImageAlts: ['Taiwan-style ground pork over white rice with a soft-boiled egg, served in a gold-rimmed bowl'],title:'BRING IT HOME',clock:'11:37 PM',paragraphs:[
        'Spoon hot steamed white rice into a shallow bowl.',
        'Pile the Taiwan mince generously over the rice. Make sure some of the concentrated sauce drips down into the rice.',
        'Top with a soft-boiled egg with a runny yolk.'
      ],stepImages:['images/recipes/addictive-spicy-taiwan-ground-pork/step-05-01.jpg']}
    ],
    notes:[
      ['The Fresh Chili Trick','Fresh red chili replaces the dried chili traditionally used in many versions of Taiwan mince. Finely chopping the chili with the seeds and membrane distributes the heat throughout the meat rather than giving you occasional bites of whole chili.'],
      ['Why the Sauce Is Deliberately Generous','This version is designed specifically for rice. The mince shouldn’t be dry like ordinary *soboro* (そぼろ: finely crumbled and seasoned ground meat). It should sit somewhere between a stir-fried mince and a braised mince, with enough concentrated sauce to soak into the rice. The rice is supposed to get spicy, too.']
    ],
    finePrint:{
      'BEST EATEN':'Fresh, served hot over steamed white rice with a soft-boiled egg.',
      'MAKE AHEAD':'Yes. Prepare the Taiwan mince ahead of time. Cook the rice and soft-boiled egg just before serving.',
      'STORAGE':'Refrigerate the Taiwan mince in an airtight container for up to 3 days. Store the rice separately.',
      'FREEZER':'Freeze the Taiwan mince in an airtight container for up to 1–2 months. Thaw in the refrigerator before reheating.',
      'REHEAT':'Reheat the mince in the microwave or on the stovetop. Add a splash of water if it becomes too dry.'
    },
    tags:['Restaurant', 'Main Dishes', 'Japanese', 'Taiwan', 'Ground Pork', 'Ground Meat', 'Garlic', 'Fresh Red Chili', 'Garlic Chives', 'Doubanjiang', 'Spicy', 'Rice Bowl'],
    mainIngredients:['Ground Pork','Garlic','Fresh Red Chili','Garlic Chives','Doubanjiang'],
    usualsCategory:''
  },

  {
    slug:'apple-creme-brulee',
    title:'Apple Crème Brûlée',
    seoTitle:'Spiced Apple Crème Brûlée',
    source:'Movie & TV',
    original:'Amélie (2001)',
    dish:'Crème Brûlée with Spiced Apples',
    cuisine:'French',
    course:'Desserts',
    categories:['Desserts'],
    dateAdded:'2026-09-27',
    timeStamp:'11:20 PM',
    description:'French apple crème brûlée with spiced cinnamon apples under a silky custard and crisp caramelized sugar top—inspired by Amélie.',
    heroImage:'images/recipes/apple-creme-brulee/hero.jpg',
    heroImageAlt: 'Apple crème brûlée in a white cocotte with a caramelized sugar top, a spoon lifting out a scoop, on a red gingham cloth', recipeImage:'images/recipes/apple-creme-brulee/recipe.jpg',
    recipeImageAlt: 'Overhead view of four apple crème brûlée cocottes with caramelized sugar tops on a red gingham cloth',
    unitOverrides:{metric:{'apples':'g','unsalted butter':'g','brown sugar':'g','lemon juice':'ml','ground cinnamon':'g','whole milk':'ml','35% whipping cream':'ml','granulated sugar':'g','granulated sugar, for brûlée':'g','vanilla extract':'ml'},imperial:{'apples':'cup','unsalted butter':'tbsp','brown sugar':'tbsp','lemon juice':'tbsp','granulated sugar':'tbsp','ground cinnamon':'tsp','vanilla extract':'tsp'}},
    integerUnits:{metric:['apples','unsalted butter','brown sugar','lemon juice','ground cinnamon','whole milk','35% whipping cream','granulated sugar','vanilla extract','granulated sugar, for brûlée','granulated sugar for br l e']},
    usCupFractions:true,
    densityOverrides:{'brown sugar|tbsp':12.5,'granulated sugar|tbsp':12.5},
    stepQuantityConversion:true,
    story:`What is the first thing that comes to mind when you hear crème brûlée?

For me, it’s the movie *Amélie*. She’s so cut but a little awkward, wonderfully imaginative, and knows exactly what she likes and dislikes. More than anything, she’s someone who finds happiness in the smallest, simplest things. Plunging her hand into a sack of grain, skipping stones across a canal, dipping her fingers into water, and, of course, cracking the caramelized top of a crème brûlée with the back of a teaspoon.
That little scene has always stayed with me. There’s something so satisfying about the sound of a spoon breaking through that thin, glass-like layer of caramel, revealing the soft custard underneath. It’s such a simple pleasure, but somehow it feels special every single time.
It reminds me that happiness doesn’t always have to come from something big or extraordinary. Sometimes, it’s just about slowing down and appreciating the little things we might otherwise overlook. A favourite dessert, a quiet evening, or that first satisfying crack of caramel.

So, one night, I felt like making crème brûlée. But, as usual, I wanted to give a classic recipe my own little twist.
Instead of serving a traditional vanilla custard on its own, I tucked a layer of tender, cinnamon-spiced apples at the bottom of each ramekin. They’re gently cooked until soft but not mushy, with just enough cinnamon to bring out their natural sweetness. Hidden underneath the custard, they make a lovely little surprise when you dig your spoon all the way to the bottom.
The combination also reminds me a little of apple pie and vanilla custard, two comforting flavours that are hard to go wrong with. The apples bring a gentle tartness and a fruity sweetness, while the cinnamon adds a cosy warmth. It’s a small change, but it gives the dessert a completely different personality.

I also decided to experiment with the custard itself. Traditional crème brûlée is usually made with heavy cream, egg yolks, sugar, and vanilla. For this version, I use a combination of 35% whipping cream and whole milk instead of relying entirely on cream.
Why? Because I wanted something rich and silky, but not too heavy. The milk softens the richness of the cream and gives the custard a delicate texture with a clean finish. It also lets the vanilla and cinnamon-spiced apples shine without making the whole dessert feel overly rich. With the fruit layer underneath, I think this lighter balance works particularly well.

One little lesson I learned the hard way: the first time I made crème brûlée, I completely forgot that I didn’t own a kitchen torch. Somehow, I thought a tiny lighter would do the job. Let me tell you, trying to caramelize the sugar with that little thing took forever! After that experience, I finally bought a proper kitchen torch, and now the whole process takes just a few seconds.
So, before you start, make sure you actually have a kitchen torch ready. You don’t want to find yourself in the same situation as I did. After all, that beautifully crackable caramelized top is the whole point of crème brûlée!

And then comes the best part: the caramelized top, of course!
A little sugar, a kitchen torch, and just a few moments are all you need to create that thin, crisp layer of caramel. Let it cool until it hardens, then take the back of a teaspoon and give it a gentle tap. That little crack is practically the whole reason to make crème brûlée!
Beneath the crisp caramel is a smooth vanilla custard, followed by a layer of soft, fragrant apples. Every spoonful brings together the contrast of crunchy and creamy, rich and refreshing, sweet and slightly tart.

It’s not quite the classic French crème brûlée, and that’s perfectly fine. I like the idea of taking something familiar and making it a little more personal.
Maybe that’s what I love most about this dessert. It’s inspired by a movie about finding joy in everyday moments, and it gives me one more little reason to enjoy a quiet night in.

So, get comfortable, stretch out on the sofa, put on your favourite film, and make yourself something good. And whatever you do, don’t forget to crack the top before taking your first bite!
`,
    ingredientFile:[
  {
    name:'APPLE',
    tag:'THE FRUIT FOUNDATION',
    details:[
      ['Flavour','Sweet-tart, crisp, and floral.'],
      ['Best Choice','In Canada, Honeycrisp is a popular choice for baking. Unlike softer apples that can turn mushy, Honeycrisp holds its shape well while releasing just enough tart juices to balance the rich dairy.'],
      ['Substitute','Pink Lady or Braeburn offer a similar sweet-tart balance. Firm pears are another option for a softer, more autumnal fruit base.'],
      ['Cooking Secret','Sautéing the apples beforehand does more than soften them—it also evaporates excess moisture. Adding raw apples directly to the custard can release water during baking and interfere with the silky texture of the set cream.']
    ]
  },
 
{
  name: 'WHOLE MILK + 35% WHIPPING CREAM',
  tag: 'THE CREAMY BALANCE',
  details: [
    [
      'THE 3:1 RATIO',
      'This recipe uses a 3:1 ratio of 35% whipping cream to whole milk. That means 75% cream and 25% milk, giving you a rich custard that is still lighter than one made entirely with heavy cream.'
    ],
    [
      'WHY ADD MILK?',
      'Whole milk softens the richness of the cream and gives the custard a delicate, silky texture with a clean finish. It also allows the vanilla flavour to come through without making the dessert feel too heavy.'
    ],
    [
      'WHY IT WORKS WITH APPLES',
      'The cinnamon-spiced apple layer adds natural sweetness, fruitiness, and a little acidity. A custard made entirely with cream could make the overall dessert feel overly rich. The addition of milk creates a gentler balance, allowing the apples and vanilla custard to complement each other.'
    ],
    [
      'CAN I USE ALL CREAM?',
      'Yes! For a richer, more traditional crème brûlée texture, replace the whole milk with additional 35% whipping cream. The result will be more indulgent and creamy, although slightly heavier.'
    ],
    [
      'CAN I MAKE IT LIGHTER?',
      'You can also try a 2:1 ratio of cream to whole milk for a lighter custard. Keep in mind that changing the dairy ratio can affect the richness and setting of the custard, so make sure to bake gently and avoid overbaking.'
    ]
  ]
}
],
    ingredients:[
      {group:'APPLE MIXTURE'},
      {amount: 225,unit:'g',imperialAmount:1.5,imperialUnit:'cup',item:'Apples, peeled, cored, and cut into 1/2 inch / 1 cm cubes'},
      {amount:14,unit:'g',imperialAmount:1,imperialUnit:'tbsp',item:'Unsalted butter'},
      {amount:20,unit:'g',imperialAmount:1.5,imperialUnit:'tbsp',item:'Brown sugar'},
      {amount:15,unit:'ml',imperialAmount:1,imperialUnit:'tbsp',item:'Lemon juice'},
      {amount:2,unit:'g',imperialAmount:0.75,imperialUnit:'tsp',item:'Ground cinnamon'},
      {amount:1,unit:'pinch',imperialAmount:1,imperialUnit:'pinch',item:'Fine salt'},
      {group:'CUSTARD'},
      {amount:125,unit:'ml',imperialAmount:0.5,imperialUnit:'cup',item:'Whole milk'},
      {amount:375,unit:'ml',imperialAmount:1.5,imperialUnit:'cup',item:'35% whipping cream'},
      {amount:90,unit:'g',imperialAmount:5,imperialUnit:'large',item:'Egg yolks'},
      {amount:63,unit:'g',imperialAmount:5,imperialUnit:'tbsp',item:'Granulated sugar'},
      {amount:5,unit:'ml',imperialAmount:1,imperialUnit:'tsp',item:'Vanilla extract'},
      {amount:1,unit:'pinch',imperialAmount:1,imperialUnit:'pinch',item:'Fine salt'},
      {group:'BRÛLÉE'},
      {amount:50,unit:'g',imperialAmount:0.25,imperialUnit:'cup',item:'Granulated sugar, for brûlée'}
    ],
    stats:{prep:'20 mins',cook:'35 mins',chill:'2 hrs+',total:'2 hrs 55 mins+',serves:'6',quiet:'⭐⭐⭐⭐⭐'},
    steps:[
      {number:'01',
        stepImageAlts: ['Diced apples on a wooden cutting board', 'A pat of butter melting in a frying pan', 'Diced apples with brown sugar and cinnamon in the pan before cooking', 'Diced apples cooked soft and glossy in the pan, stirred with a wooden spatula'],title:'PREHEAT & SOFTEN THE APPLES',clock:'11:20 PM',paragraphs:[
        'Preheat your oven to 140°C / 285°F.',
        'Melt {{qty:unsalted butter}} butter over medium heat.',
        'Add {{qty:apples}} apples, {{qty:brown sugar}} brown sugar, {{qty:lemon juice}} lemon juice, {{qty:Ground Cinnamon}} cinnamon, and a pinch of salt.',
        'Cook for 5–7 mins, until the apples are tender but still hold their shape.',
        'If there is excess liquid, cook for another 1–2 mins until glossy but not wet.',
        'Cool slightly.'
      ],stepImages:['images/recipes/apple-creme-brulee/step-01-01.jpg','images/recipes/apple-creme-brulee/step-01-02.jpg','images/recipes/apple-creme-brulee/step-01-03.jpg','images/recipes/apple-creme-brulee/step-01-04.jpg']},
      {number:'02',
        stepImageAlts: ['Egg yolks and sugar in a glass bowl', 'Milk and cream heating in a saucepan', 'Smooth pale custard mixture in a glass bowl', 'Custard being strained through a fine-mesh sieve into a bowl'],title:'MAKE THE CUSTARD',clock:'11:32 PM',paragraphs:[
        'Heat {{qty:whole milk}} whole milk and {{qty:35% whipping cream}} 35% whipping cream over medium-low heat until hot and steaming, but do not boil.',
        'Whisk {{qty:Egg yolks}} egg yolks, {{qty:CUSTARD::Granulated sugar}} sugar, and a pinch of salt gently. Avoid creating too much foam.',
        'Slowly add the hot dairy while whisking.',
        'Stir in {{qty:vanilla extract}} vanilla extract.',
        'Strain through a fine-mesh sieve.',
        'Let the custard rest for 5–10 mins, then skim off any foam.'
      ],stepImages:['images/recipes/apple-creme-brulee/step-02-01.jpg','images/recipes/apple-creme-brulee/step-02-02.jpg','images/recipes/apple-creme-brulee/step-02-03.jpg','images/recipes/apple-creme-brulee/step-02-04.jpg']},
      {number:'03',
        stepImageAlts: ['Six small white cocottes filled with cooked diced apples'],title:'FILL',clock:'11:42 PM',paragraphs:[
        'Divide the apples among mini cocottes.',
        'Pour the custard over the apples, almost to the top.'
      ],stepImages:['images/recipes/apple-creme-brulee/step-03-01.jpg']},
      {number:'04',
        stepImageAlts: ['Custard poured over the apples in six cocottes, set in a baking pan for a water bath'],title:'WATER BATH & BAKE',clock:'11:45 PM',paragraphs:[
        'Place the cocottes in a deep baking dish.',
        'Add hot water until it reaches halfway up the sides of the cocottes.',
        'Bake at 140°C / 285°F for 30–35 mins.',
        'The edges should be set while the centres still have a gentle, even wobble.',
        'Carefully remove the cocottes from the water bath.',
        'Cool, then refrigerate for at least 2 hours, preferably overnight.'
      ],stepImages:['images/recipes/apple-creme-brulee/step-04-01.jpg']},
      {number:'05',
        stepImageAlts: ['Six baked custards sprinkled with sugar, one being cracked with a spoon to test the set', 'Torching the sugar on top of the custards until caramelized', 'Spoon breaking through the caramelized sugar crust of an apple crème brûlée'],title:'CRACK THE TOP',clock:'DAY',paragraphs:[
        'Blot any moisture from the surface.',
        'Sprinkle {{qty:BRÛLÉE::Granulated sugar}} sugar evenly (approx. {{fixed:2 tsp}} for each cocotte) over the six custards in a thin layer.',
        'Torch until deeply golden and glassy. Let stand for 2–3 mins.',
        'Crack the caramelized top with the back of a spoon, like *Amélie*.'
      ],stepImages:['images/recipes/apple-creme-brulee/step-05-01.jpg','images/recipes/apple-creme-brulee/step-05-02.jpg']}
    ],
    notes:[
      ['Keeping the Apples Distinct','Cooking the apples separately concentrates their flavour and removes excess moisture before they meet the custard. Just be careful not to overcook them—keeping a slight crispness gives the best contrast in texture.'],
      ['A Smooth Surface','Gentle mixing, straining, resting, and skimming off any foam help keep the custard surface glass-smooth. Baking in a water bath is equally crucial, as it gently cooks the eggs and prevents your silky custard from turning into scrambled eggs.'],
      ["Don’t Overbake",'The centre should still wobble gently when it comes out of the oven. It will continue to set as it cools in its ramekin.']
    ],
    finePrint:{
      'BEST EATEN':'Tomorrow, after chilling thoroughly. Caramelize the sugar just before serving.',
      'MAKE AHEAD':'Yes. Prepare the custard ahead of time and refrigerate. Caramelize the sugar just before serving.',
      'STORAGE':'Cover and refrigerate for up to 3–4 days. Caramelize the sugar just before serving.',
      'FREEZER':'Not applicable.',
      'REHEAT':'Not applicable.'
    },
    tags:['Desserts','French','Apples','Creme Brulee','Custard','Movie & TV'],
    mainIngredients:['Apples', 'Whipping Cream', 'Whole Milk', 'Egg Yolks', 'Cinnamon', 'Vanilla'],
    usualsCategory:''
  },


  {
    slug:'mexican-calabaza-en-tacha-pumpkin-pie',
    title:'Calabaza en Tacha Pumpkin Pie', description:'Mexican-inspired pumpkin pie reimagining calabaza en tacha with whole-spice infused cream, cinnamon, star anise, and orange-molasses glaze.',
    source:'Movie & TV', sourceSecondary:'Family & Tradition', original:'Coco (2017)', dish:'Calabaza en Tacha Inspired Pumpkin Pie', cuisine:'Mexican',
    course:'Baking', courseDisplay:'Baking, Desserts', categories:['Baking','Desserts'],
    dateAdded:'2026-09-27', timeStamp:'11:48 PM',
    usCupFractions:true, stepQuantityConversion:true,
    heroImage:'images/recipes/mexican-calabaza-en-tacha-pumpkin-pie/hero.jpg',
    heroImageAlt: 'Slice of glazed pumpkin pie with pumpkin seeds on a white plate, with a sugar skull and marigolds behind it',
    recipeTitle:'Calabaza en Tacha Pumpkin Pie', showPan:true,
    recipeImage:'images/recipes/mexican-calabaza-en-tacha-pumpkin-pie/recipe.jpg',
    recipeImageAlt: 'Slice of glazed pumpkin pie with pumpkin seeds on a white plate with a fork, on a colorful skull-patterned cloth', usesUsual:'building-block-pie-crust',
    story:`Mexico’s *Día de Muertos*, the traditional celebration featured in the movie *Coco*, centres around remembering and welcoming back loved ones who have passed away.

Celebrated especially on November 1 and 2, families create vibrant ofrendas (altars) decorated with photographs, candles, marigolds, and the favourite foods that their loved ones enjoyed.

Growing up in Japan, our summer tradition of welcoming ancestral spirits during *Obon* (お盆) was always quiet, solemn, and reflective. I wasn’t used to a tradition that celebrates and remembers the dead in such a bright, warm, and lively way. When I watched *Coco*, I found that perspective beautiful and special.

*Calabaza en Tacha* is a traditional Mexican seasonal pumpkin sweet often placed on these ofrendas. Traditionally, pieces of hard-shelled pumpkin are slowly simmered in a dark piloncillo (panela) syrup infused with whole cinnamon, cloves, star anise, and fresh orange until perfectly tender and glazed.

Tonight, I wanted to create something a little different from a standard pumpkin pie—a dessert warmly inspired by *Calabaza en Tacha*, taking a quiet moment late at night to remember the people I love. By transferring those traditional flavours into a pie format, using spice-infused cream and topping it with a glossy orange-molasses syrup, this pie comes together with a beautifully rounded flavour and a smooth, comforting texture.`,
    ingredientFile:[
    {name: 'PUMPKIN PURÉE',
     tag:'THE VELVETY BASE',
      details: [
        ['Flavour', 'Earthy, naturally sweet, mellow, and velvety.'],
        ['Canned vs. Fresh', 'While roasting a whole sugar pumpkin from scratch is lovely, canned pumpkin purée actually has a lower, more consistent water content. At midnight, using pure pumpkin purée guarantees a silky custard without risking a watery pie base.'],
        ['Best choice', 'Look for 100% pure pumpkin purée on the label, not canned "pumpkin pie mix," which already contains added sugar and ground spices.']]
    },
    {name: 'DARK BROWN SUGAR + MOLASSES',
     tag:'THE PILONCILLO DUPE',
      details: [
        ['What is Piloncillo?', 'Piloncillo (or Panela) is unrefined whole cane sugar traditional to Mexican cooking. It has an intense, smoky, dark-caramel flavour that standard white sugar cannot match.'],
        ['Why Molasses?', 'Combining dark brown sugar with a touch of dark molasses introduces that distinct, slightly bitter, mineral-rich complexity of authentic piloncillo, mimicking its cooked-down syrup flavour perfectly.']]
    },
    {name: 'THE WHOLE SPICE INFUSION (CINNAMON, STAR ANISE, CLOVE, ORANGE PEEL)',
     tag:'THE AROMATIC HEART',
     details: [
        ['Why Whole Spices Instead of Powder?', 'Standard pumpkin pies rely on ground cinnamon, nutmeg, and ginger, which can make the custard look muddy and feel slightly gritty on the tongue. By gently steeping whole spices in warm 10% cream, the fat absorbs their pure, aromatic essential oils.'],
        ['The Magic of Orange Peel', 'Steeping a strip of fresh orange peel introduces bright citrus oils to the dairy. It cuts through the heavy pumpkin and rich eggs, leaving a fresh, fragrant finish that defines Calabaza en Tacha. Just be careful not to over-steep, as it can turn bitter.']]
    }
  ],
    stats:{prep:'25 mins',cook:'55–65 mins',chill:'4 hrs+',total:'5 hrs 20 mins+',serves:'6-8',pan:'9 inch / 23 cm pie dish',quiet:'⭐⭐⭐⭐☆'},
   ingredients:[
      {group:'PIE CRUST',usualSlug:'building-block-pie-crust',usualLabel:'Building Block Pie Crust'},
      {group:'CALABAZA FILLING'},
      {amount:398,unit:'ml',imperialAmount:1.59,imperialUnit:'cup',item:'Pumpkin purée'}, {amount:2,unit:'large',imperialAmount:2,imperialUnit:'large',item:'Eggs'}, {amount: 187.5,unit:'ml',imperialAmount:0.75,imperialUnit:'cup',item:'10% cream (Half & Half)'},
      {amount:55,unit:'g',imperialAmount:0.25,imperialUnit:'cup',item:'Dark brown sugar'}, {amount:10,unit:'ml',imperialAmount:2,imperialUnit:'tsp',item:'Molasses'}, {amount:15,unit:'ml',imperialAmount:1,imperialUnit:'tbsp',item:'Orange juice'}, {amount:1.5,unit:'g',imperialAmount:0.25,imperialUnit:'tsp',item:'Salt'},
      {group:'SPICE INFUSION'},
      {amount:0.5,unit:'',imperialAmount:0.5,imperialUnit:'',item:'Cinnamon stick'}, {amount:2,unit:'',imperialAmount:2,imperialUnit:'',item:'Whole cloves'}, {amount:1,unit:'',imperialAmount:1,imperialUnit:'',item:'Star anise'}, {amount:1,unit:'strip',imperialAmount:1,imperialUnit:'strip',item:'Orange peel, 1 inch / 2–3 cm long'},
      {group:'THE PILONCILLO SYRUP'},
      {amount:38,unit:'g',imperialAmount:3,imperialUnit:'tbsp',item:'Dark brown sugar'}, {amount:5,unit:'ml',imperialAmount:1,imperialUnit:'tsp',item:'Molasses'}, {amount:30,unit:'ml',imperialAmount:2,imperialUnit:'tbsp',item:'Orange juice'}, {amount:15,unit:'ml',imperialAmount:1,imperialUnit:'tbsp',item:'Water'}, {amount:1,unit:'strip',imperialAmount:1,imperialUnit:'strip',item:'Orange peel, 1 inch / 2–3 cm long'}, {amount:1,unit:'pinch',imperialAmount:1,imperialUnit:'pinch',item:'Salt'}
    ],
    steps:[
      {number:'01',
      stepImageAlts: ['Unbaked pie crust pricked with a fork in a glass pie dish', 'Partially blind-baked pie crust, pale golden and set'],
      title:'MAKE THE CRUST',clock:'11:48 PM',paragraphs:['Preheat your oven to 175°C / 350°F.','Start with one of our usual recipes — Building Block Pie Crust (OPTION B — PARTIAL BLIND-BAKE).', 'Line the chilled crust with parchment paper and fill with pie weights or dried beans. Bake at 175°C / 350°F for 10 minutes. Remove the parchment and weights, then bake for another 5 minutes, until the bottom looks dry.','(Alternatively, prick the base with a fork and bake for 15 minutes without weights.)','Let cool slightly before adding the filling.'],stepNote:'**Midnight Shortcut:** Use a good-quality store-bought pie crust and skip the blind-baking step. Tonight is about the filling.',
      stepImages:['images/recipes/building-block-pie-crust/step-04-01.jpg','images/recipes/building-block-pie-crust/step-04-02.jpg']
      },
      {number:'02',
        stepImageAlts: ['Orange peel strip, star anise, cloves and a cinnamon stick laid out on a white surface', 'Cream with cloves, cinnamon stick and orange peel in a saucepan', 'Warm spiced cream infusion in a saucepan, ready to strain'],title:'INFUSE THE SPICES',clock:'12:05 AM',paragraphs:['Squeeze the orange juice and keep the orange peel strip aside for the spice infusion and syrup.','Pour {{qty:CALABAZA FILLING::10% Cream (Half & Half)}} 10% cream into a small saucepan.','Add {{qty:SPICE INFUSION::Cinnamon Stick}} cinnamon stick, {{qty:SPICE INFUSION::Whole Cloves}} whole cloves, {{qty:SPICE INFUSION::Star Anise}} star anise, and {{qty:SPICE INFUSION::Orange peel, 1 inch / 2–3 cm long}} of orange peel.','Warm gently over low heat for 10 mins. Do not let the 10% cream boil.','Turn off the heat and let the spices steep for another 10 mins.','Remove the cinnamon stick, cloves, star anise, and orange peel. Prolonged steeping can make the peel bitter.','While the infused 10% cream is still warm, whisk in {{qty:CALABAZA FILLING::Dark Brown Sugar}} dark brown sugar and {{qty:CALABAZA FILLING::Molasses}} molasses until completely dissolved.'],stepImages:['images/recipes/mexican-calabaza-en-tacha-pumpkin-pie/step-02-01.jpg','images/recipes/mexican-calabaza-en-tacha-pumpkin-pie/step-02-02.jpg','images/recipes/mexican-calabaza-en-tacha-pumpkin-pie/step-02-03.jpg']},
      {number:'03',
        stepImageAlts: ['Pumpkin purée and two egg yolks in a glass bowl before whisking', 'Pumpkin filling whisked smooth in a glass bowl'],title:'MAKE THE FILLING',clock:'12:18 AM',paragraphs:['In a large bowl, whisk together {{qty:CALABAZA FILLING::Pumpkin purée}} pumpkin purée, {{qty:CALABAZA FILLING::Eggs}} eggs, {{qty:CALABAZA FILLING::Orange Juice}} orange juice, and {{qty:CALABAZA FILLING::Salt}} salt.','Slowly pour in the warm spiced 10% cream mixture.','Whisk gently until everything is smooth and evenly combined.'],stepImages:['images/recipes/mexican-calabaza-en-tacha-pumpkin-pie/step-03-01.jpg','images/recipes/mexican-calabaza-en-tacha-pumpkin-pie/step-03-02.jpg']},
      {number:'04',
        stepImageAlts: ['Pumpkin filling poured into an unbaked pie crust'],title:'BAKE',clock:'12:22 AM',paragraphs:['Pour the pumpkin filling into the crust.','Bake for 40–50 mins.','The edges should be set while the centre still has a slight wobble when the pie is gently shaken.','Remove from the oven.','Let the pie cool slightly until it is no longer hot, then refrigerate.','Don’t worry if the centre looks slightly soft when it first comes out. The custard will continue to set as it cools.'],stepImages:['images/recipes/mexican-calabaza-en-tacha-pumpkin-pie/step-04-01.jpg']},
      {number:'05',
        stepImageAlts: ['Piloncillo-style syrup of dark sugar, molasses and orange peel in a saucepan'],title:'FAKE THE PILONCILLO SYRUP',clock:'12:45 AM',paragraphs:['Add {{qty:THE PILONCILLO SYRUP::Dark Brown Sugar}} dark brown sugar, {{qty:THE PILONCILLO SYRUP::Molasses}} molasses, {{qty:THE PILONCILLO SYRUP::Orange Juice}} orange juice, {{qty:THE PILONCILLO SYRUP::Water}} water, {{qty:THE PILONCILLO SYRUP::Orange peel, 1 inch / 2–3 cm long}} of orange peel, and {{qty:THE PILONCILLO SYRUP::Salt}} salt to a small saucepan.','Bring to a gentle simmer over medium-low heat.','Cook for 3–5 mins, stirring occasionally, until the sugar has dissolved and the syrup has thickened slightly.','Remove the orange peel. Let the syrup cool slightly.'],stepImages:['images/recipes/mexican-calabaza-en-tacha-pumpkin-pie/step-05-01.jpg']},
      {number:'06',
        stepImageAlts: ['Baked and chilled pumpkin pie glazed with a thin layer of dark syrup', 'Finished pie decorated with five pumpkin seeds around the edge'],title:'FINISH',clock:'NEXT DAY',paragraphs:['Once the pie is no longer hot, refrigerate for at least 4 hours, preferably overnight.','Before serving, spoon a thin layer of the piloncillo syrup over the surface. For the glossiest finish, warm the syrup slightly and drizzle it over the pie just before serving.'],stepImages:['images/recipes/mexican-calabaza-en-tacha-pumpkin-pie/step-06-01.jpg','images/recipes/mexican-calabaza-en-tacha-pumpkin-pie/step-06-02.jpg']}
    ],
    notes:[
      ['The Art of Steeping (Why Whole Spices Matter)','Instead of dumping ground "pumpkin pie spice" into the bowl, I steep whole cinnamon, star anise, cloves, and orange peel in warm 10% cream over low heat. Fat is an incredible flavour carrier. By letting the spices sit in the warm dairy for 20 mins, you get a clean, silky custard infused with a soft, rounded botanical aroma without any grittiness.'],
      ['Recreating Piloncillo without Piloncillo',"Authentic Calabaza en Tacha relies on piloncillo cones. Since it’s not always in my pantry late at night, combining dark brown sugar with a splash of molasses mimics that deep, unrefined caramel profile effortlessly."],
      ['Why the Glaze Goes on Last (And How to Apply It)','Traditional Calabaza en Tacha pumpkin is coated in a sticky, glossy reduction. Drizzling our warm orange-molasses syrup over the chilled custard just before serving gives each slice a gorgeous sheen and an instant hit of bright citrus-caramel sweetness on your first bite. Do not drizzle the syrup the night before, as the custard will gradually absorb it, leaving the top surface looking dull and matte. Also, I recommend gently pouring or spooning the syrup straight over the pie instead of brushing it on—a pastry brush can leave unsightly streak marks on the delicate custard surface.']
    ],
    finePrint:{
      'BEST EATEN':'Tomorrow, after chilling thoroughly. The orange and spices develop a rounder flavour overnight. For the cleanest slices, refrigerate for several hours before serving. Serve cold or at room temperature.',
      'MAKE AHEAD':'Yes. Make the pie the day before serving so it can chill overnight.',
      'STORAGE':'Cover and refrigerate for up to 3 days. Store the orange-molasses syrup separately in a covered container in the refrigerator for up to 5 days.',
      'FREEZER':'Freeze the fully cooled pie, wrapped tightly and placed in a freezer-safe container, for up to 1 month for best quality. Thaw overnight in the refrigerator before serving. The filling may be slightly softer after thawing.',
      'REHEAT':'Gently warm individual slices in a low oven if you prefer the pie warm.'
    },
    tags:['Movie & TV', 'Baking', 'Desserts', 'Mexican', 'Pumpkin', 'Pumpkin Pie', 'Pie', 'Calabaza en Tacha', 'Día de Muertos', 'Ofrenda', 'Cinnamon', 'Molasses', 'Make Ahead'], mainIngredients:['Pumpkin Purée', 'Dark Brown Sugar', 'Molasses', 'Orange', 'Cinnamon', 'Star Anise', 'Cloves'], usualsCategory:''
  },
  {
    slug:'banana-banana-cream-pie', title:'Banana Banana Cream Pie', description:'Rich homemade banana cream pie made with skillet-cooked overripe bananas blended into silky custard, fresh banana halves, and a spiced biscuit crust.', source:'Midnight Experiment', dish:'Banana Cream Pie with Roasted Banana Custard & Spiced Crust', cuisine:'American',
    course:'Baking', courseDisplay:'Baking, Desserts', categories:['Baking','Desserts'], dateAdded:'2026-09-27', timeStamp:'2:55 AM',
    heroImage:'images/recipes/banana-banana-cream-pie/hero.jpg',
    heroImageAlt: 'Slice of banana cream pie topped with whipped cream and banana slices on a white plate with lace behind it', recipeImage:'images/recipes/banana-banana-cream-pie/recipe.jpg',
    recipeImageAlt: 'Overhead view of a banana cream pie decorated with whipped cream and banana slices, with bananas beside the pie dish',
    unitOverrides:{imperial:{'plain biscuits, finely crushed':'cup','unsalted butter, melted':'cup','whole milk':'cup','granulated sugar':'tbsp','cornstarch':'tbsp','35% Whipping Cream':'cup','Granulated Sugar, To Taste':'tbsp'}},
    densityOverrides:{'plain biscuits|cup':100,'granulated sugar|tbsp':35/3},
    usCupFractions:true,
    forceCupUnits:true,
    compactStory:true,
    stepQuantityConversion:true,
    story:`A few nearly black bananas had been sitting on my counter for way too long. They were way past the point where I’d normally eat them fresh, but as it turns out, they were absolute perfection for this pie.

I started looking through traditional banana cream pie recipes and noticed that most of them rely on a few slices of fresh banana hiding underneath a mountain of standard vanilla custard.

I wanted a pie that was seriously, unapologetically banana-y. Not vanilla pudding with a vague hint of banana flavour, but a rich, velvety banana custard made from real fruit.

So I took those overripe bananas, cooked them down in a skillet until they were thick, dark, and sweet, and blended them right into the custard. Then, I tucked fresh banana halves underneath for a little bite and that beautiful, clean cross-section when you slice into it.

To complement all that fruitiness, I crafted a custom spiced biscuit crust. The warm, exotic notes of cinnamon, ginger, and nutmeg cut through the rich sweetness of the banana, creating a beautiful depth of flavour.

Basically, this pie is my answer to one very simple, late-night question:
What if we just stopped treating the banana like an afterthought and made the banana the custard itself?`,
ingredientFile:[
  {
    name:'BANANA',
    tag:'OUR HERO!',
    details:[
      ['Flavour','Deep and caramel-like when roasted, with a fresh, aromatic sweetness when raw.'],
      ['Where to find','Your Kitchen Counter'],
      ['Best Choice','Choose very ripe bananas with heavily spotted or almost completely black skins. The blacker, the better! As bananas develop dark skins and abundant brown spots, their starches convert into natural sugars, making them soft, fragrant, and ideal for baking.'],
      ['Storage','Keep at room temperature until fully ripe. If your bananas are still green, place them in a paper bag with a ripe apple or banana to speed up ripening.'],
      ['Why Cook?','Cooking the bananas in a skillet drives off excess moisture and concentrates their natural sugars, creating a thick, jammy texture and deep banana flavour without adding extra sugar.']
    ]
  },
  {
    name:'PLAIN BISCUITS',
    tag:'THE CRUST FOUNDATION',
    details:[
      ['Flavour','A crisp, spiced crumb crust featuring cinnamon, ginger, and nutmeg that beautifully balances the rich, sweet banana filling.'],
      ['Substitute','Biscoff cookies or graham crackers. If using Biscoff, skip the cinnamon, ginger, and nutmeg. Simply combine the crumbs with melted butter.'],
      ['Crust Technique','Baking the crust for 8–10 mins helps set its structure, preventing it from becoming soggy under the rich custard and fresh bananas.']
    ]
  },
  {
    name:'WHOLE MILK',
    tag:'THE CREAMY BALANCE',
    details:[
      ['Why Whole Milk?','Its fat content gives the filling a richer, creamier mouthfeel while keeping the custard lighter than one made entirely with cream.'],
      ['Substitute', 'The same amount of 2% milk and unsweetened plant-based milk works too, but the filling will be slightly lighter.']
        ]
      }
    ],
    stats: { prep: '20 mins', cook: '30 mins', chill: '3 hrs+', total: '3 hrs 50 mins+', serves: '6-8', pan: '9 inch / 23 cm pie dish', quiet: '⭐⭐⭐☆☆' },
    showPan: true,
    showChill: true,
    ingredients: [
      { group: 'CRUST' },
      { amount: 187.5, unit: 'g', imperialAmount: 1.5, imperialUnit: 'cup', item: 'Plain biscuits, finely crushed' },
      { amount: 2, unit: 'g', imperialAmount: 0.5, imperialUnit: 'tsp', item: 'Ground cinnamon' },
      { amount: 1, unit: 'g', imperialAmount: 0.25, imperialUnit: 'tsp', item: 'Ground ginger' },
      { amount: 1, unit: 'pinch', imperialAmount: 1, imperialUnit: 'pinch', item: 'Ground nutmeg' },
      { amount: 1.5, unit: 'g', imperialAmount: 0.25, imperialUnit: 'tsp', item: 'Salt' },
      { amount: 80, unit: 'g', imperialAmount: 0.35, imperialUnit: 'cup', item: 'Unsalted butter, melted' },
      { group: 'FILLING' },
      { amount: 250, unit: 'g', imperialAmount: 3, imperialUnit: 'medium', item: 'VERY ripe bananas, mashed' },
      { amount: 2, unit: '', imperialAmount: 2, imperialUnit: 'medium', item: 'Firm ripe bananas, cut in half lengthwise' },
      { amount: 416.67, unit: 'ml', imperialAmount: 1.667, imperialUnit: 'cup', item: 'Whole milk' },
      { amount: 54, unit: 'g', imperialAmount: 3, imperialUnit: 'large', item: 'Egg yolks' },
      { amount: 50, unit: 'g', imperialAmount: 4, imperialUnit: 'tbsp', item: 'Granulated sugar' },
      { amount: 32, unit: 'g', imperialAmount: 4, imperialUnit: 'tbsp', item: 'Cornstarch' },
      { amount: 5, unit: 'ml', imperialAmount: 1, imperialUnit: 'tsp', item: 'Vanilla extract' },
      { amount: 1, unit: 'pinch', imperialAmount: 1, imperialUnit: 'pinch', item: 'Salt' },
      { group: 'TOPPING (OPTIONAL)' },
      { amount: 187.5, unit: 'ml', imperialAmount: 0.75, imperialUnit: 'cup', item: '35% whipping cream' },
      { amount: 38, unit: 'g', imperialAmount: 3, imperialUnit: 'tbsp', item: 'Granulated sugar' },
      { unit: '', item: 'Cinnamon, for finishing', hideIngredientInfo: true },
      { unit: '', item: 'Sliced Banana, for finishing', hideIngredientInfo: true }
    ],
    steps: [
      {
        number: '01',
        stepImageAlts: [
          'Three very ripe, spotted bananas on a white surface',
          'Mashed bananas in a nonstick skillet before cooking down',
          'Mashed bananas cooked down into a darker, jammy paste, stirred with a wooden spoon'
        ],
        title: 'TURN IT UP & MAKE IT JAMMY',
        clock: '2:55 AM',
        paragraphs: [
          'Preheat your oven to 175°C / 350°F.',
          'Cook {{qty:VERY ripe bananas, mashed}} very ripe mashed bananas in a nonstick skillet over medium-low heat for 8–12 mins, stirring often.',
          'Keep cooking until the moisture cooks off and the banana turns thick, glossy, and jammy.',
          'No sugar. No butter. Just banana. Set aside.'
        ],
        stepImages: []
      },
      {
        number: '02',
        stepImageAlts: [
          'Crushed biscuit crumbs with melted butter and spice in a glass bowl',
          'Buttery crumb mixture spread loosely in a pie dish',
          'Crumb mixture pressed firmly into an even pie crust'
        ],
        title: 'FAKE THE BISCOFF',
        clock: '3:08 AM',
        paragraphs: [
          'Crush {{qty:Plain biscuits, finely crushed}} plain biscuits finely.',
          '**Food Processor (Fastest):** Pulse for about 30 seconds.',
          '**Quiet Mode:** Seal in a zip-top bag and roll with a rolling pin—perfect for late-night baking.',
          'Mix with {{qty:Ground cinnamon}} cinnamon, {{qty:Ground ginger}} ginger, {{qty:Ground nutmeg}} nutmeg, {{qty:Salt}} salt, and {{qty:Unsalted butter, melted}} melted butter.',
          'Press firmly into a 9 inch / 23 cm pie dish.',
          'Bake for 8-10 mins, then let cool.'
        ],
        stepNote: '**Midnight Shortcut:** Skip the oven entirely! Just press the crust into the dish and freeze it while making the filling. It won\'t be quite as toasted, but it sets super fast.',
        stepImages: []
      },
      {
        number: '03',
        stepImageAlts: [
          'Banana halves cut lengthwise on a wooden cutting board',
          'Banana halves arranged in a ring around the edge of the crumb crust'
        ],
        title: 'HIDE THE BANANAS',
        clock: '3:18 AM',
        paragraphs: [
          'Peel {{qty:firm ripe bananas, cut in half lengthwise}} firm-ripe bananas and cut each one in half lengthwise.',
          'Arrange the banana halves along the outer edge of the cooled crust, flat-side down.'
        ],
        stepImages: ['images/recipes/banana-banana-cream-pie/step-03-01.jpg', 'images/recipes/banana-banana-cream-pie/step-03-02.jpg']
      },
      {
        number: '04',
        stepImageAlts: ['Sugar, cornstarch, and salt in a glass bowl', 'Eggs being whisked into the mixture', 'Smooth, pale yellow paste of egg and cornstarch in a glass bowl','Milk being heated in a saucepan'],
        title: 'PREPARE THE CUSTARD BASE',
        clock: '3:22 AM',
        paragraphs: [
          'In a mixing bowl, combine {{qty:FILLING::granulated sugar}} sugar, {{qty:cornstarch}} cornstarch, and {{qty:FILLING::salt}} salt.',
          'Add {{qty:FILLING::Egg yolks}} egg yolks and whisk until smooth and completely lump-free.',
          'Meanwhile, heat {{qty:FILLING::Whole milk}} milk in a saucepan over medium heat until steaming, with small bubbles forming around the edges. Do not boil.'
        ],
        stepImages: ['images/recipes/banana-banana-cream-pie/step-04-01.jpg', 'images/recipes/banana-banana-cream-pie/step-04-02.jpg', 'images/recipes/banana-banana-cream-pie/step-04-03.jpg', 'images/recipes/banana-banana-cream-pie/step-04-04.jpg']
      },
      {
        number: '05',
        stepImageAlts: [
          'Warm milk poured slowly into the egg and flour mixture while whisking',
          'Milk custard whisked smooth in a saucepan',
          'Thickened custard in a saucepan, being stirred with a whisk',
        ],
        title: 'MAKE IT THICK',
        clock: '3:26 AM',
        paragraphs: [
          'Slowly pour the warm milk into the egg mixture while whisking continuously.',
          'Return the mixture to the saucepan and cook over medium-low heat, whisking constantly and scraping the bottom and corners.',
          'Once the custard thickens and large bubbles appear, continue cooking for another minute while whisking.',
           'It is thick enough when it coats the back of a spoon and a line drawn with your finger stays clear.',
          'Remove from the heat.'
        ],
        stepImages: ['images/recipes/banana-banana-cream-pie/step-05-01.jpg', 'images/recipes/banana-banana-cream-pie/step-05-02.jpg', 'images/recipes/banana-banana-cream-pie/step-05-03.jpg']
      },
      {
        number: '06',
        stepImageAlts: [
          'Cooked banana and vanilla added to the warm custard in the saucepan',
          'Banana custard blended smooth in a blender jar',
          'Smooth banana custard filling spread over the bananas in the pie crust'
        ],
        title: 'BLEND THE BANANA IN',
        clock: '3:30 AM',
        paragraphs: [
          'Transfer the warm custard to a food processor. Add the concentrated banana and {{qty:vanilla extract}} vanilla extract.',
          'Blend until completely smooth and silky.',
          'Pour the banana cream over the top and smooth the surface.',
          'Refrigerate for at least 3 hours. Overnight is even better!'
        ],
        stepImages: ['images/recipes/banana-banana-cream-pie/step-06-01.jpg', 'images/recipes/banana-banana-cream-pie/step-06-02.jpg', 'images/recipes/banana-banana-cream-pie/step-06-03.jpg'],
        stepNote: '**Quiet Mode:** Want a little texture? Skip the food processor and stir it in by hand.'
      },
      {
        number: '07',
        stepImageAlts: [
          'Whipped cream in a glass bowl',
          'Finished banana cream pie ringed with whipped cream dollops and banana slices'
        ],
        title: 'TOP IT OFF',
        clock: 'NEXT DAY',
        paragraphs: [
          'Whip {{qty:TOPPING (Optional)::35% whipping cream}} cold heavy cream to soft peaks. Add {{qty:TOPPING (Optional)::Granulated sugar}} sugar and whip to medium-firm peaks.',
          'Dollop over the chilled pie and finish with cinnamon and sliced banana, if you like.'
        ],
        stepImages: ['images/recipes/banana-banana-cream-pie/step-07-01.jpg', 'images/recipes/banana-banana-cream-pie/step-07-02.jpg']
      }
    ],
    notes:[
      ['Midnight (Non)Compromises','Even in the middle of the night, concentrating the bananas is a non-negotiable.\n\nThose nearly black bananas are already packed with natural sweetness, so instead of adding more sugar, I cook them down in a skillet until their moisture evaporates and their natural sugars become concentrated.'],
      ['Experiment 1: The Banana Shape','Putting whole round banana slices in the pie made the banana presence too overwhelming.\n\nThe slices took over each bite and made the texture feel repetitive.\n\nCutting the fresh bananas **in half lengthwise** solved that problem.\n\nThe larger pieces create a clean cross-section while giving the pie a firm, juicy banana texture that contrasts with the smooth filling.'],
      ['Experiment 2: Concentrating the Banana','Simply mashing overripe bananas into the custard didn’t give the banana flavour enough intensity.\n\nCooking the banana in a skillet first changed everything.\n\nThe excess moisture cooks away, the natural sugars become concentrated, and the banana develops a deeper, almost caramel-like flavour.'],
      ['Experiment 3: Blend it All Together',"I originally considered keeping the banana and vanilla custards separate, but that meant making two different layers and adding extra steps.\n\nInstead, I decided to blend the concentrated banana directly into the finished custard.\n\nThe food processor turns everything into a completely smooth, silky banana cream while keeping the process simple. (If you prefer a little rustic texture or don’t want to wake up the house by running a food processor late at night—you can simply whisk or mash the cooked banana paste into the custard by hand.)\n\nThe result is a filling that tastes intensely of banana from the first bite to the last."],
      ['The Result','The final pie has a simple but satisfying contrast.\n\nThe fresh banana gives it texture, the concentrated banana brings depth, and the whipped cream adds a light finish.\n\nMost importantly, the banana isn’t just sitting somewhere underneath the custard.\n\n**The banana is the custard!**']
    ],
    finePrint:{
      'BEST EATEN':'Tomorrow, after chilling thoroughly. Enjoy chilled straight from the fridge.',
      'MAKE AHEAD':'Yes. Prepare the pie the day before serving so it has time to chill thoroughly.',
      'STORAGE':'Store in an airtight container in the refrigerator for up to 3 days.',
      'FREEZER':'Freezing is not recommended. The bananas may darken and the custard filling can become watery or change texture after thawing.',
      'REHEAT':'Not applicable.'
    },
    tags:['Baking', 'Desserts', 'American', 'Banana', 'Banana Cream Pie', 'Pie', 'Biscuit Crust', 'Cinnamon', 'Ginger', 'Make Ahead'], mainIngredients:['Bananas', 'Whole Milk', 'Egg Yolks', 'Biscuits', 'Cinnamon'],usualsCategory:''
  },
  {
    slug:'sweet-potato-ginger-pie', title:'Sweet Potato Ginger Pie', description:'Creamy sweet potato ginger pie inspired by Chinese sweet potato ginger soup, balancing roasted sweet potato with fresh grated ginger and cinnamon.', source:'Midnight Experiment', dish:'Sweet Potato Ginger Pie with Spiced Sweet Potato Custard Pie',original:'', cuisine:'Chinese', cuisineSecondary:'American',
    course:'Baking', courseDisplay:'Baking, Desserts', categories:['Baking','Desserts'], dateAdded:'2026-09-27', timeStamp:'11:35 PM',
    heroImage:'images/recipes/sweet-potato-ginger-pie/hero.jpg',
    heroImageAlt: 'Slice of sweet potato ginger pie with a sprig of mint on a white plate, with the whole pie in the background', recipeImage:'images/recipes/sweet-potato-ginger-pie/recipe.jpg',
    recipeImageAlt: 'Whole sweet potato ginger pie topped with candied ginger on a rustic cloth, with a small bowl of limes and spices', usesUsual:'building-block-pie-crust', usCupFractions:true, forceCupUnits:true, stepQuantityConversion:true,
    story:`This pie is inspired by a traditional Chinese dessert soup called Sweet Potato Ginger Soup (番薯姜糖水). It’s a simple, comforting sweet soup made by simmering sweet potatoes with fresh ginger and sugar in water. Nothing fancy, just a few everyday ingredients that come together beautifully.

I’ve always loved how well sweet potato and ginger go together. The earthy, natural sweetness of sweet potato balances the warm, peppery kick of fresh ginger. When I came across this combination, I thought, why not turn it into a pie? And it works even better than I imagined!

Rather than simply swapping pumpkin for sweet potato in a classic pumpkin pie recipe, I wanted to give this pie its own personality. I wanted something a little warmer and more fragrant, with fresh ginger playing a starring role instead of sitting quietly in the background.

That’s why I use freshly grated ginger rather than ground ginger. Fresh ginger has a brighter, livelier flavour and a gentle heat that spreads through every bite. It’s especially lovely on a cold evening or after a long, exhausting day when all you want is something comforting.

The result is a silky, creamy filling made with naturally sweet roasted sweet potatoes, a little cinnamon for warmth, and plenty of fresh ginger to give it that distinctive, warming kick. It’s familiar and comforting, but with a little twist that makes it feel different from your usual sweet potato pie.

A slice of this pie is almost like enjoying that traditional ginger and sweet potato soup in a completely different form. And I think that’s what makes it so special.`,
    ingredientFile:[
  {
    name:'SWEET POTATOES',
    tag:'THE COMFORTING CORE',
    details:[
      ['Flavour','Naturally sweet, earthy, creamy, and comforting.'],
      ['Roasting vs. Quick Cooking','Roasting whole sweet potatoes in their skins helps convert starches into maltose, developing deeper sweetness while evaporating excess moisture. If you choose the midnight shortcut (microwaving or boiling), let the cooked sweet potato steam-dry thoroughly before mashing so your pie filling won’t turn watery.'],
      ['Substitute','Japanese (Satsumaimo) or Korean sweet potatoes work well for an even denser, sweeter interior. You may need a splash of extra cream to loosen the thicker purée.'],
      ['Storage','Store whole sweet potatoes in a cool, dry, well-ventilated place. Once cooked, refrigerate in an airtight container for up to 3 days.']
    ]
  },
  {
    name:'FRESH GINGER',
    tag:'THE AROMATIC KICK',
    details:[
      ['Flavour','Warm, peppery, citrusy, and pleasantly spicy.'],
      ['Peeling Tip','Use the edge of a spoon to gently scrape away the skin. It follows ginger’s knobby shape and reaches into tight corners without removing too much flesh. If using organic ginger, you can also leave the skin on after washing and scrubbing it thoroughly.'],
      ['Substitute','Ground ginger can be used. Use ¾ tsp (1½ g) ground ginger to replace 3/4 tsp (6 g) fresh ginger. Ground ginger provides gentle background warmth, while finely grated fresh ginger delivers the bright, peppery, citrusy zing that defines the flavour of Sweet Potato Ginger Dessert Soup (番薯姜糖水).'],
      ['Storage','Submerge peeled ginger in a clean container of water, refrigerate, and change the water every 2–3 days. For longer storage, freeze whole and grate directly from frozen.']
    ]
  },
  {
    name:'10% CREAM (Half & Half)',
    tag:'ONLY 10%, BUT ESSENTIAL',
    details:[
      ['Flavour','Light, creamy, and milky.'],
      ['Why Here','Heavy 35% whipping cream can coat the palate and dull the fresh ginger aroma. Using 10% cream provides just enough dairy fat to create a silky custard while keeping the dessert light and allowing the ginger flavour to shine.'],
      ['Substitute','For a similar fat content, mix 7 parts 2% milk with 3 parts 35% whipping cream (about ¼ cup (60ml) milk + 2 tbsp (30ml) cream for this recipe)'],
    ]
  }
],
    stats:{prep:'30 mins',cook:'1 hr 45 mins',chill:'2 hrs+',total:'4 hrs 15 mins+',serves:'8',quiet:'⭐⭐⭐⭐☆'},
    ingredients:[
      {group:'PIE CRUST',usualSlug:'building-block-pie-crust',usualLabel:'Building Block Pie Crust'},
      {group:'FILLING'},
      {amount:398,unit:'ml',imperialAmount:1.59,imperialUnit:'cup',item:'Sweet potato, cooked, mashed'}, {amount:90,unit:'ml',imperialAmount:6,imperialUnit:'tbsp',item:'10% cream (Half & Half)'}, {amount:70,unit:'g',imperialAmount:0.33,imperialUnit:'cup',item:'Granulated sugar'}, {amount:114,unit:'g',imperialAmount:2,imperialUnit:'large',item:'Eggs'}, {amount: 5,unit:'g',imperialAmount:1,imperialUnit:'tsp',item:'Fresh ginger, finely grated'}, {amount:2,unit:'g',imperialAmount:0.75,imperialUnit:'tsp',item:'Ground cinnamon'}, {amount:3,unit:'g',imperialAmount:0.5,imperialUnit:'tsp',item:'Salt'},
      {group:'TOPPING (OPTIONAL)'},
      {unit:'',item:'Crystallized ginger, finely chopped, for finishing'}, {unit:'',item:'Ground cinnamon, for dusting'}
    ],
    steps:[
      {number:'01',
        stepImageAlts: ['One whole sweet potato on a dark baking tray before roasting', 'Roasted sweet potato with its skin peeled away on a dark tray'],title:'COOK THE SWEET POTATO',clock:'11:35 PM',paragraphs:[
        'For the best flavour, roast whole sweet potatoes at 175°C / 350°F for 45–60 mins, until completely soft.',
        '**Midnight Shortcut — Microwave**','Peel and cut the sweet potato into chunks. Place in a microwave-safe bowl with a small splash of water and cover. Microwave on high for 6–8 mins, stirring once halfway, until fork-tender.',
        '**Midnight Shortcut — Boil**','Peel and cut the sweet potato into chunks. Simmer in water for 15–20 mins, until fork-tender.'
      ],stepImages:[]},
      {number:'02',
        stepImageAlts: ['Unbaked pie crust pricked with a fork in a glass pie dish', 'Partially blind-baked pie crust, pale golden and set'],title:'MAKE THE CRUST',clock:'11:45 PM',paragraphs:[
        'While the sweet potatoes are roasting… start making Building Block Pie Crust (OPTION B — PARTIAL BLIND-BAKE).', 'Line the chilled crust with parchment paper and fill with pie weights or dried beans. Bake at 175°C / 350°F for 10 minutes. Remove the parchment and weights, then bake for another 5 minutes, until the bottom looks dry.','(Alternatively, prick the base with a fork and bake for 15 minutes without weights.)', 'Let cool slightly before adding the filling.',
        '**Midnight Shortcut**','Use a good-quality store-bought pie crust and skip the blind-baking step. Tonight is about the filling.'
      ],stepImages:['images/recipes/building-block-pie-crust/step-04-01.jpg','images/recipes/building-block-pie-crust/step-04-02.jpg']},
      {number:'03',
        stepImageAlts: ['Mashed sweet potato in a glass bowl', 'Sweet potato, eggs, cream, grated ginger and spices in a glass bowl before whisking', 'Sweet potato filling whisked smooth in a glass bowl'],title:'BLEND THE FILLING',clock:'12:25 AM',paragraphs:[
        'Once the sweet potato is cooked and cool enough to handle, measure {{qty:Sweet Potato, Cooked, Mashed}} and mash it thoroughly.',
        'Finely grate {{qty:Fresh Ginger, Finely Grated}} ginger.',
        'Combine {{qty:Sweet Potato, Cooked, Mashed}} sweet potato, {{qty:10% Cream (Half & Half)}} 10% cream, {{qty:FILLING::Granulated Sugar}} Granulated Sugar, {{qty:eggs}} eggs, {{qty:Fresh Ginger, Finely Grated}} fresh ginger, {{qty:Ground Cinnamon}} ground cinnamon, and {{qty:Salt}} salt.',
        'Blend until completely smooth.',
        '**Food Processor (Fastest):** Blend the sweet potato and all remaining filling ingredients and blend briefly until silky.']},
      {number:'04',
        stepImageAlts: ['Sweet potato filling poured into an unbaked pie crust', 'Baked sweet potato pie with a set, slightly cracked surface'],title:'BAKE',clock:'12:30 AM',paragraphs:[
        'Pour the filling into the crust.',
        'Bake at 175°C / 350°F for 40–50 mins.',
        'The edges should be set and the centre should still have a slight wobble.',
        'Remove from the oven and cool completely at room temperature.',
        'The filling will continue to set as it cools.'
      ],stepImages:[]},
      {number:'05',
        stepImageAlts: ['Finished sweet potato ginger pie topped with a piece of candied ginger and small ginger bits'],title:'CHILL & FINISH',clock:'1:20 AM',paragraphs:[
        'Let the pie cool completely before refrigerating. Once cooled, refrigerate for at least 2 hours, preferably overnight.',
        'Just before serving, sprinkle the pie with finely chopped crystallized ginger and a light dusting of cinnamon.',
        'Slice and serve chilled.'
      ],stepImages:[]}
    ],
    notes:[
      ['Recreating the Soup Flavour',`Fresh ginger is the signature. It gives the pie the warm, peppery character that defines Chinese Sweet Potato Ginger Dessert Soup (番薯姜糖水).
Keep the spices simple. There is no nutmeg, cloves, cardamom, or vanilla. Cinnamon supports the ginger instead of turning this into a classic pumpkin-spice pie.
Don’t over-sweeten it. The sweet potato provides natural sweetness, while crystallized ginger adds a little sweetness and a pleasant spicy bite.`],
      ['Moisture Control (This is CRUCIAL!)',`No time to roast? If you take the midnight shortcut and boil your sweet potato chunks, spread them out on a plate for 5 mins after draining to let the steam escape. Excess trapped water will weaken the custard structure and lead to a soggy pie base.`]
    ],
    finePrint:{
      'BEST EATEN':'Tomorrow, after chilling thoroughly, when the sweet potato, ginger, and cinnamon flavours have had time to come together.',
      'MAKE AHEAD':'Yes. Make the pie the day before serving and refrigerate overnight.',
      'STORAGE':'Cover and refrigerate for up to 4 days.',
      'FREEZER':'Freeze the fully cooled pie, wrapped tightly and placed in a freezer-safe container, for up to 1 month for best quality. Thaw overnight in the refrigerator. The filling may soften slightly after thawing.',
      'REHEAT':'Gently warm individual slices in a low oven if you prefer the pie warm.'
    },
    tags:['Midnight Experiment', 'Baking', 'Desserts', 'Chinese', 'American', 'Sweet Potato', 'Fresh Ginger', 'Ginger', 'Pie', 'Cinnamon', 'Make Ahead'],mainIngredients:['Sweet Potatoes', 'Fresh Ginger', '10% Cream', 'Cinnamon', 'Eggs']
  },
  {
    slug:'building-block-pie-crust', title:'Building Block Pie Crust', source:'The Usuals', cuisine:'American', course:'Baking', courseDisplay:'Baking', categories:['Baking'], dish:'Homemade Pie Crust (3 Ways: No-Bake, Partial & Full Blind-Bake)',dateAdded:'2026-09-27', timeStamp:'',
    isUsuals:true, usualsCategory:'BASES & CRUSTS', foundInIntro:'Recipes that use this crust...', hideRecipeTags:true,
    description:'Reliable homemade butter pie crust with instructions for no pre-bake, partial blind-bake, and full blind-bake for sweet or savoury pies.',
    usualIntro:`**Which option should I choose?**\n\n**Option A — No pre-baking.** The crust and filling bake together. Best for fruit pies and simple custard pies like [Chess Pie](recipes/chess-pie/).\n\n**Option B — Partial blind-bake.** The crust gets a short head start before the filling goes in. Best for [Classic Pumpkin Pie](recipes/classic-pumpkin-pie/), [Sweet Potato Ginger Pie](recipes/sweet-potato-ginger-pie/), [Calabaza en Tacha Pumpkin Pie](recipes/mexican-calabaza-en-tacha-pumpkin-pie/) and [Brown Butter Maple Pecan Pie](recipes/brown-butter-maple-pecan-pie/).\n\n**Option C — Full blind-bake.** The crust is baked until golden and crisp before the filling is added. Best for fillings that are already cooked or don’t need baking.\n\nThis is our go-to pie crust — the one we come back to whenever a recipe needs a buttery, tender crust. Nothing fancy. Just a reliable crust that works.\n\nWe use it for sweet pies, savoury pies, and pretty much anything in between.\n\nThis recipe makes enough for one double-crust pie, or two single-crust pies. If you only need a bottom crust, use half and freeze the rest. Or make the full batch anyway. Future-you might be grateful when the midnight urge to bake strikes.`,
    heroImage:'images/recipes/building-block-pie-crust/hero.jpg',
    heroImageAlt: 'Golden baked pie crust in a glass pie dish on a gray linen cloth',
    unitOverrides:{imperial:{'all-purpose flour':'cup','cold unsalted butter, cubed':'cup','salt':'tsp'},metric:{'cold water':'ml'}},
    densityOverrides:{'all purpose flour|cup':120,'cold unsalted butter cubed|cup':113},
    stepQuantityConversion:true,
    usCupFractions:true,
    ingredientFile: [
  { name: 'ALL-PURPOSE FLOUR',
    tag: 'THE PASTRY FOUNDATION',
    details: [['FLAVOUR', 'Neutral, versatile, and forms the structural network of the flaky layers.'],
      ['WHY HERE', 'Provides the ideal balance of protein to build a tender yet sturdy crust.'],
      ['SUBSTITUTE', 'The same amount of pastry flour for a more tender crumb, though all-purpose flour is the most reliable for holding shapes like pie edges.']]
  },
  {
    name: 'COLD UNSALTED BUTTER',
    tag: 'THE FLAKY MAGIC',
    details: [['FLAVOUR', 'Rich, buttery, and aromatic.'],
      ['WHY HERE', 'As cold butter melts in the oven, water evaporates to create steam pockets, resulting in those classic flaky layers.'],
      ['TIPS', 'Always keep your butter cold. If it gets too warm during mixing, chill the dough before rolling.']]
  }
],
    ingredients:[
      {amount:360,unit:'g',imperialAmount:3,imperialUnit:'cup',item:'All-purpose flour'},
      {amount:226,unit:'g',imperialAmount:1,imperialUnit:'cup',item:'Cold unsalted butter, cubed'},
      {amount:6,unit:'g',imperialAmount:1,imperialUnit:'tsp',item:'Salt'},
      {minAmount:80,maxAmount:100,unit:'ml',imperialMinAmount:5,imperialMaxAmount:7,imperialMinUnit:'tbsp',imperialMaxUnit:'tbsp',item:'Cold water'}
    ],
    stats:{prep:'20 mins',cook:'20–45 mins depending on finish',total:'40–65 mins depending on finish',serves:'Enough for one 9 inch / 23 cm double-crust pie, or two single-crust pies.',pan:'9 inch / 23 cm pie dish',quiet:'⭐⭐⭐⭐☆'},
    steps:[
      {number:'01',
        stepImageAlts: ['Flour with cubes of cold butter in a glass bowl', 'Butter worked into the flour until it resembles coarse crumbs', 'Shaggy pie dough coming together in a glass bowl'],title:'MAKE THE DOUGH',clock:'',paragraphs:[
        'Mix {{qty:All-purpose flour}} flour and {{qty:salt}} salt in a large bowl. Add {{qty:Cold unsalted butter, cubed}} cold, cubed butter and work it into the flour until the mixture resembles coarse crumbs, with some small pieces of butter still visible.',
        'Start with {{qty:Cold water}} cold water, adding it gradually while mixing gently. Add more, a little at a time, only until the dough holds together when pressed. It should not feel wet or sticky.',
        '**Midnight Shortcut:** Use a food processor. Pulse the flour, salt, and cold butter until coarse crumbs form. Add the water gradually and pulse just until the dough begins to come together. Avoid overmixing.'
      ]},
      {number:'02',
        stepImageAlts: ['Pie dough block cut into two equal pieces', 'Two rounds of pie dough side by side', 'A disc of pie dough dusted with flour', 'Pie dough rolled out flat with a wooden rolling pin'],title:'DIVIDE & CHILL',clock:'',paragraphs:[
        'Divide the dough into two equal portions. Shape each portion into a flat disc, wrap tightly, and refrigerate for at least 30 mins, or until firm but still pliable.',
        'For a single-crust pie, use one portion and freeze the other for later. For a double-crust pie, use one disc for the base and the other for the top.',
        'When ready to assemble, roll out the dough on a lightly floured surface. Transfer the bottom crust to a 9 inch / 23 cm pie dish, gently pressing it into the base and sides without stretching. Trim or crimp the edges as needed.',
        'If the dough feels too firm to roll, let it sit at room temperature for a few minutes. If it becomes soft or sticky, return it to the refrigerator before continuing.'
      ]},
      {number:'',
        stepImageAlts: ['Unbaked pie crust fitted into a pie dish with a crimped edge', 'Strips of pie dough cut for a lattice top', 'Lattice pie crust woven over dark cherry filling', 'Lattice-topped cherry pie with small pieces of butter, ready to bake'],title:'OPTION A — NO PRE-BAKING',clock:'',paragraphs:[
        '**For pies that bake with their filling**',
        'Add the filling to the unbaked crust and bake according to the individual pie recipe.',
        'For a double-crust pie, roll out the second portion, cover the filling, and gently press the top and bottom edges together to seal. Trim any excess dough, crimp the edges, and cut a few vents in the top crust to let steam escape.',
        'Follow the temperature and baking time specified in the individual pie recipe. Fruit pies often need a longer bake so the filling cooks through and the bottom crust has time to bake properly.'
      ]},
      {number:'',
        stepImageAlts: ['Unbaked pie crust pricked with a fork in a glass pie dish', 'Partially blind-baked pie crust, pale golden and set'],title:'OPTION B — PARTIAL BLIND-BAKE',clock:'',paragraphs:[
        '**For pies that need a head start**',
        'Preheat your oven to 175°C / 350°F, unless the individual pie recipe specifies otherwise.',
        'Prick the base several times with a fork.','Line the chilled crust with parchment paper, pressing it gently into the base and sides. Fill with pie weights or dried beans, distributing them evenly to support the sides as well as the base.',
        'Bake for about 10 mins, until the edges are set and the pastry no longer looks raw. Carefully remove the parchment and weights. Return the crust to the oven for another 5 mins. The base should look dry and set, but it does not need to be fully browned.',
        'Let the crust cool slightly, then add the filling and continue baking according to the individual pie recipe.',
        '**Midnight Compromise — No Pie Weights?:** Pricking the base with a fork before baking can help steam escape, but it is less reliable than weights for preventing the sides from shrinking or slumping. If you skip the weights, bake for 15 mins but keep a close eye on the crust as it bakes.'
      ]},
      {number:'',
        stepImageAlts: ['Unbaked pie crust pricked all over with a fork before blind-baking', 'Fully blind-baked pie crust, deep golden brown'],title:'OPTION C — FULL BLIND-BAKE',clock:'',paragraphs:[
        '**For pies with cooked or no-bake fillings**',
        'Preheat your oven to 175°C / 350°F, unless the filling recipe specifies otherwise.',
        'Line the chilled crust with parchment paper and fill with pie weights or dried beans. Bake for about 15–20 mins, until the edges are set and the pastry no longer looks raw.',
        'Carefully remove the parchment and weights. Prick the base several times with a fork, then return the crust to the oven for another 15–25 mins, checking regularly, until the base is dry and the pastry is evenly golden.',
        'The total baking time will vary depending on your oven and pie dish, so look for the finished texture and colour rather than relying on the clock alone. Cool completely before adding the filling.'
      ]}
    ],
    notes:[
      ['The Two-Minute Decision','Before you start, ask what happens to the filling after it goes into the crust. If the filling and crust bake together, choose No Pre-Baking for pies such as Sweet Cherry Pie, unless the individual recipe says otherwise. If the filling needs less oven time than the crust, choose Partial Blind-Baking. If the filling will not be baked, choose Full Blind-Baking and cool the crust completely before filling. Always follow the individual pie recipe if it specifies a particular crust preparation method.'],
      ['Tip #1 — Keep the Butter Cold','Cold butter is part of what gives pie crust its flaky texture. If it softens too much before baking, the crust can lose some of that texture and shrink more easily. If the dough starts feeling greasy or soft, stop and put it back in the fridge. There is no need to rush it.'],
      ['Tip #2 — Water Is a Slow Addition','Start with the smaller amount and add more gradually. The dough is ready when you can press a handful together and it holds its shape. It may still look a little crumbly. That is fine. You want it to come together, not become a smooth, wet ball.'],
      ['Tip #3 — Crumbly Is Not Always a Crisis','If the dough falls apart when pressed, it may simply need a little more water. Sprinkle in cold water a teaspoon at a time and gently press the dough together. Avoid kneading it until smooth. Too much handling can make the crust tough.'],
      ['Tip #4 — Give It a Cold Rest','Chilling the shaped crust helps firm the butter and relax the dough, making it less likely to shrink in the oven. The refrigerator is the usual choice; the freezer is the midnight shortcut. Dough frozen solid may need time to soften before it can be handled. Aim for cold and firm, not brittle.'],
      ['Tip #5 — Let the Glass Dish Tell You','Glass pie dishes heat differently from metal ones. Check the bottom and edges instead of relying on time alone. If the base still looks pale or damp, it may need more time.']
    ],
    finePrint:{
      'BEST EATEN':'Use the crust in your chosen pie, following that recipe’s baking instructions.',
      'MAKE AHEAD':'Yes. Prepare the dough ahead of time and refrigerate until ready to use.',
      'STORAGE':'Wrap dough tightly and refrigerate for 2–3 days.',
      'FREEZER':'Wrap unused dough tightly and freeze for up to 2 months for best quality. Thaw in the refrigerator before using. A shaped, unbaked pie shell can also be frozen; follow the individual pie recipe for baking from frozen or thawed.',
      'REHEAT':'Not applicable.'
    },
    tags:['The Usuals', 'Bases & Crusts', 'Pie', 'Pie Crust', 'Blind Bake', 'Butter Pastry', 'Make Ahead', 'Freezer Friendly'], mainIngredients:['All-Purpose Flour', 'Cold Unsalted Butter', 'Salt', 'Cold Water']
  },

  {
    slug:'fun-key-lime-pie', title:'Easy Fun(Key) Lime Pie', source:'Grocery Store Find', original:'', dish:'Easy Persian Lime Pie with Toasted Meringue', cuisine:'American', dateAdded:'2026-10-08',
    course:'Baking', courseDisplay:'Baking, Desserts', categories:['Baking','Desserts'], timeStamp:'11:20 PM',
    description:'Easy key lime pie made with accessible Persian limes, extra lime zest, sweetened condensed milk, sour cream, and toasted meringue.',
    story:`Key Lime Pie is everywhere in Toronto. I kept seeing it in grocery store freezer sections and bakery display cases, almost as if it were just another everyday dessert.

One night, I decided to make one myself and went looking for actual Key limes.
And suddenly, they were nowhere to be found.

The pie was easy to find. The Key limes were not.

So I stopped hunting for the elusive Key lime and worked with what I could actually buy: standard Persian limes.

A traditional Key Lime Pie is a clash of extremes—intensely sharp lime sourness meeting heavy, syrup-sweet condensed milk. The first time I ever tried an authentic slice, my immediate thought was, *“Wow, everything about this is SO strong... this is THE classic American flavour!”*

To make it a little milder and more refined for my late-night palate, I brought in sour cream for extra body and a soft, smooth tang.

It isn’t a traditional Key Lime Pie, but it delivers all the creamy, tart, and sun-bright character I was craving. It’s a Key Lime Pie-inspired dessert, made with the limes you can actually find!`,
    heroImage:'images/recipes/fun-key-lime-pie/hero.jpg',
    heroImageAlt: 'Slice of key lime pie with a toasted meringue top on a white plate, with fresh limes and the rest of the pie behind it', recipeImage:'images/recipes/fun-key-lime-pie/recipe.jpg',
    recipeImageAlt: 'Overhead view of a key lime pie with a toasted meringue topping, with fresh limes beside the dish',
    stepQuantityConversion:true,
    usCupFractions:true,
    forceCupUnits:true,
    ingredientFile:[
  {
    name:'SWEETENED CONDENSED MILK',
    tag:'THE SWEET & MILKY MAGIC',
    details:[
      ['Flavour','Rich, milky, and intensely sweet, with a caramel-like note.'],
      ['Best Choice','Use standard full-fat sweetened condensed milk. The entire 300 ml can is used in this recipe.'],
      ['Why Here','The acidity in lime juice reacts with the milk proteins (casein), helping the filling thicken naturally without the need for starch or gelatin.'],
      ['No Substitute (unfortunately)','Evaporated milk is not a direct substitute. It is unsweetened and has a much thinner consistency.'],
      ['Storage','Refrigerate any leftovers in an airtight container after opening.']
    ]
  },
  {
    name:'PERSIAN / TAHITI LIMES',
    tag:'THE ACCESSIBLE STAR',
    details:[
      ['Flavour','Bright, tart, fresh, and aromatic.'],
      ['Best Choice','Choose firm, heavy limes with fragrant skin. Since the zest is used, organic or unwaxed limes are ideal. If using waxed limes, scrub and rinse them thoroughly before zesting.'],
      ['Why Here','Regular Persian (Tahiti) limes are much easier to find in Toronto while still providing the bright acidity and fresh lime aroma this pie needs.'],
      ['Why Extra Zest?','Persian limes are generally less floral and intense than tiny Key limes. Adding a generous finely grated fresh zest helps bridge that flavour gap, bringing vivid lime aromatics to every bite.'],
      ['Substitute','Key limes can be used if you are lucky enough to find them. Use the same total amount of juice. Bottled Key lime juice works in a pinch, but fresh juice and zest are preferred for the brightest flavour.'],
      ['Storage','Store whole limes at room temperature for short-term use or refrigerate them for longer storage.'],
      ['Juicing Tip','One average-sized lime yields about 2 tbsp (30 ml) of fresh juice. Roll each lime firmly against the counter before juicing to help release more juice. Make sure to zest the limes before squeezing.']
    ]
  },
  {
    name:'SOUR CREAM',
    tag:'THE UNSUNG HERO',
    details:[
      ['Flavour','Creamy and slightly tangy, with a subtle fermented note.'],
      ['Best Choice','Use regular full-fat sour cream rather than a very low-fat version.'],
      ['Why Here','It adds body, creaminess, and extra tang to the filling without increasing the amount of condensed milk.'],
      ['Substitute','The same amount of plain full-fat Greek yogurt can work, although the flavour will be slightly different.']
    ]
  },
  {
    name:'CREAM OF TARTAR',
    tag:'THE MERINGUE BACKBONE',
    details:[
      ['Flavour','Mildly acidic, but the small amount used here does not noticeably affect the flavour.'],
      ['Why Here','Egg white proteins can over-expand and collapse easily. Cream of tartar helps stabilize the protein network, reducing the risk of the meringue weeping (releasing liquid) or shrinking after baking.'],
      ['Substitute','A small amount of lemon juice or white vinegar can help stabilize meringue, but cream of tartar is preferred here because it adds very little extra liquid.'],
      ['Midnight Fix','If you don’t have cream of tartar, you can still make the meringue without it. Make sure the bowl and beaters are completely clean and dry, and add the sugar gradually.']
    ]
  }
],
    ingredients:[
      {group:'GRAHAM CRACKER CRUST'},
      {amount:187.5,unit:'g',imperialAmount:1.5,imperialUnit:'cup',item:'Graham crackers, finely crushed'},
      {amount:76,unit:'g',imperialAmount:0.33,imperialUnit:'cup',item:'Unsalted butter, melted'},
      {group:'LIME FILLING'},
      {amount:300,unit:'ml',imperialAmount: 1.2,imperialUnit:'cup',item:'Sweetened condensed milk'},
      {amount:54,unit:'g',imperialAmount:3,imperialUnit:'large',item:'Egg yolks'},
      {amount:58,unit:'g',imperialAmount:0.25,imperialUnit:'cup',item:'Sour cream'},
      {amount: 125,unit:'ml',imperialAmount:0.5,imperialUnit:'cup',item:'Fresh lime juice'},
      {amount: 3,unit:'g',imperialAmount:1.5,imperialUnit:'tsp',item:'Lime zest, finely grated'},
      {group:'MERINGUE'},
      {amount:90,unit:'g',imperialAmount:3,imperialUnit:'large',item:'Egg whites'},
      {amount:50,unit:'g',imperialAmount:0.25,imperialUnit:'cup',item:'Granulated sugar'},
      {amount:0.5,unit:'g',imperialAmount:0.125,imperialUnit:'tsp',item:'Cream of tartar'}
    ],
    stats:{prep:'20 mins',cook:'30 mins',chill:'4 hrs+',total:'4 hrs 50 mins+',serves:'6-8',pan:'9 inch / 23 cm pie dish',quiet:'⭐☆☆☆☆'},
    steps:[
      {number:'01',
        stepImageAlts: ['Graham crackers being crushed in a zip-top bag with a rolling pin', 'Graham cracker crumbs mixed with melted butter in a glass bowl', 'Graham cracker crumbs pressed into a pie dish to form the crust'],title:'CRUSH IT DOWN',clock:'11:20 PM',paragraphs:[
        'Preheat your oven to 175°C / 350°F.',
        'Crush {{qty:GRAHAM CRACKER CRUST::Graham crackers, finely crushed}} graham crackers finely.',
        '**Food Processor (Fastest):** Pulse for about 30 seconds.',
        '**Quiet Mode:** Seal in a zip-top bag and roll with a rolling pin—perfect for late-night baking.',
        'Add {{qty:GRAHAM CRACKER CRUST::Unsalted butter, melted}} melted butter to the crushed graham crackers and mix until the crumbs are evenly coated.',
        'Press the crumb mixture firmly into a 9 inch / 23 cm pie dish using the flat bottom of a cup.',
        'Bake for 8–10 mins. Let it cool.'
      ],stepNote:'**Midnight Shortcut:** Skip baking and freeze the crust while you make the filling.',stepImages:['images/recipes/fun-key-lime-pie/step-01-01.jpg','images/recipes/fun-key-lime-pie/step-01-02.jpg','images/recipes/fun-key-lime-pie/step-01-03.jpg']},
      {number:'02',
        stepImageAlts: ['Fresh lime zest on a metal grater with a whole lime', 'Squeezed lime halves and a citrus press next to a cup of fresh lime juice', 'Egg yolks, condensed milk and lime zest in a glass bowl before mixing', 'Lime filling whisked smooth and pale yellow in a glass bowl'],title:'MIX THE LIME FILLING',clock:'11:32 PM',paragraphs:[
        'Finely grate {{qty:LIME FILLING::Lime zest, finely grated}} zest from the limes, then squeeze enough limes to obtain {{qty:LIME FILLING::Fresh lime juice}} fresh lime juice.',
        'Separate the eggs, placing the {{qty:LIME FILLING::Egg yolks}} egg yolks in a mixing bowl and reserving the {{qty:MERINGUE::Egg whites}} egg whites for the meringue.',
        'Add the {{qty:LIME FILLING::Sweetened condensed milk}} sweetened condensed milk, {{qty:Lime Filling::Sour Cream}} sour cream, lime zest, and lime juice to the egg yolks.',
        'Whisk everything together until completely smooth.'
      ],stepImages:['images/recipes/fun-key-lime-pie/step-02-01.jpg','images/recipes/fun-key-lime-pie/step-02-02.jpg','images/recipes/fun-key-lime-pie/step-02-03.jpg','images/recipes/fun-key-lime-pie/step-02-04.jpg']},
      {number:'03',
        stepImageAlts: ['Pale lime filling poured into the graham cracker crust', 'Lime filling after a short bake, set at the edges with a slightly firmer surface'],title:'BAKE THE FILLING',clock:'11:40 PM',paragraphs:[
        'Pour the lime filling into the cooled graham cracker crust.',
        'Bake at 175°C / 350°F for 10 mins.',
        'The edges should be beginning to set while the centre still has a gentle jiggle.',
        'Remove the pie from the oven and let it rest for 5–10 mins while preparing the meringue.'
      ],stepNote:'**Midnight Shortcut:** You can make the meringue before this step and bake the filling and meringue together for about 10 mins. Doing them separately is a little less risky and gives you more control.',stepImages:['images/recipes/fun-key-lime-pie/step-03-01.jpg','images/recipes/fun-key-lime-pie/step-03-02.jpg']},
      {number:'04',
        stepImageAlts: ['Egg whites being whipped with a hand mixer in a glass bowl', 'Glossy white meringue with soft peaks in a glass bowl'],title:'WHIP THE MERINGUE',clock:'11:50 PM',paragraphs:[
        'Place the {{qty:MERINGUE::Egg whites}} egg whites in a completely clean and dry bowl. Beat until foamy.',
        'Add {{qty:MERINGUE::Cream of tartar}} cream of tartar.',
        'Gradually add the {{qty:Meringue::Granulated sugar}} granulated sugar, a little at a time, while continuing to beat.',
        'Continue beating until the meringue is glossy and holds stiff peaks.'
      ],stepImages:['images/recipes/fun-key-lime-pie/step-04-01.jpg','images/recipes/fun-key-lime-pie/step-04-02.jpg']},
      {number:'05',
        stepImageAlts: ['Meringue being spooned over the lime filling with a spoon', 'Meringue spread to the edge of the crust in swoops and peaks'],title:'MAKE THE PEAKS',clock:'11:55 PM',paragraphs:[
        'Spoon the meringue over the **warm** lime filling.',
        'Spread the meringue all the way to the edge of the crust, making sure it completely touches and seals against the filling and crust edge. Leaving zero gaps is crucial to prevent the meringue from shrinking or weeping liquid later.',
        'Gently touch the back of a spoon to the meringue and pull straight up to build rustic, airy peaks.',
      ],stepImages:['images/recipes/fun-key-lime-pie/step-05-01.jpg','images/recipes/fun-key-lime-pie/step-05-02.jpg']},
      {number:'06',
        stepImageAlts: ['Baked key lime pie with a lightly golden meringue topping'],title:'BROWN THE MERINGUE & CHILL',clock:'12:00 AM',paragraphs:[
        'Return the pie to the 175°C / 350°F oven for about 10 mins, until the peaks are lightly golden.',
        'Watch closely near the end because the tips can brown quickly.',
        'Refrigerate for at least 4 hours before slicing.'
      ],stepImages:['images/recipes/fun-key-lime-pie/step-06-01.jpg']}
    ],
    notes:[
      ['This is a seriously easy pie.','If I had to name the most annoying part, it’s squeezing the limes and grating the zest. Once that’s done, you’re basically finished. Everything else is just mixing, baking, and waiting for the pie to chill—which is most of the work. So if you’re making this at midnight, don’t let the long recipe card fool you. The lime is the hardest part!'],
      ["Can’t Find Key Limes? Not a Problem at All!",'Key limes are tiny, seeded, and notoriously hard to find in Toronto. Regular Persian limes are readily available everywhere. By doubling down on fresh zest and adding sour cream, you get all the vivid citrus punch and creamy texture without a wild goose chase.'],
      ['Preventing Meringue Weeping','Meringue weeps (releases droplets of syrup or separates from the filling) when there is a temperature mismatch or moisture trapped between layers.\n1. Spread Over Warm Filling: Always dollop your meringue while the baked lime custard is still warm (fresh out of Step 03). The heat from below cooks the bottom of the meringue slightly, anchoring it firmly to the custard.\n2. Seal to the Edge: Spread the meringue so it touches the graham crust all the way around. Leaving any exposed filling creates a gap where moisture condenses as the pie cools.\n3. Stabilize with Acid: Cream of tartar prevents the egg white proteins from collapsing, holding onto moisture.'],
    ],
    finePrint:{
      'BEST EATEN':'A lime pie requires at least 4 hours in the fridge to set into clean slices, but leaving a meringue pie in the fridge for 2–3 days will cause the meringue to absorb humidity and turn soft.',
      'MAKE AHEAD':'Yes. Bake the night before and chill overnight in the refrigerator',
      'STORAGE':'Refrigerate, covered, for up to 2 days. Best enjoyed within 24 hours of baking to prevent meringue weeping.',
      'FREEZER':'Freezing is not recommended for this meringue-topped pie. The meringue may weep or become watery, and its texture can change after thawing.',
      'REHEAT':'Not applicable.'
    },
    tags:['Grocery Store Find', 'Baking', 'Desserts', 'American', 'Lime', 'Key Lime Pie', 'Persian Lime', 'Pie', 'Meringue', 'Sweetened Condensed Milk', 'Sour Cream'], mainIngredients:['Limes', 'Sweetened Condensed Milk', 'Sour Cream', 'Eggs', 'Graham Crackers'], usualsCategory:''
  },

  {
    slug:'tom-kha-gai',
    title:'Tom Kha Gai (Coconut Chicken Soup)',
    source:'Internet Find',
    original:'TasteAtlas',
    originalUrl:'https://www.tasteatlas.com/',
    dish:'Tom Kha Gai / ต้มข่าไก่',
    cuisine:'Thai',
    course:'Soups',
    courseDisplay:'Soups',
    categories:['Soups'], dateAdded:'2026-10-08',
    timeStamp:'11:21 PM',
    description:'Authentic-style Thai Tom Kha Gai coconut chicken soup simmered with galangal, lemongrass, makrut lime leaves, mushrooms, fish sauce, and fresh lime.',
    story:`TasteAtlas had ranked Tom Kha Gai #1 on its list of the world’s best chicken soups. I was already familiar with Tom Yum, but somehow Tom Kha Gai had always stayed in the background for me.

It sounded like a dream combination: creamy coconut milk, the bright citrus of makrut lime leaf and lemongrass, fresh lime acidity, and the gentle heat and peppery bite of chilies and galangal.

The biggest challenge was simply finding all the ingredients. The actual cooking is surprisingly quick and simple, and in a diverse city like Toronto, hunting down those fresh Asian herbs isn’t as difficult as you might think.

When I took my first sip, I instantly understood why it earned that top spot. It’s an incredible balance of contrasts: the soothing, rich coconut milk hits you first, followed by the sharp citrus of makrut lime and lemongrass, the woody-peppery warmth of fresh galangal, and finally a clean, bright sour kick from fresh lime juice. It’s rich, velvety, sour, and mildly spicy all in one spoon.

If the internet was calling it the world’s best chicken soup, I just had to find out for myself even at midnight…!`,
    heroImage:'images/recipes/tom-kha-gai/hero.jpg',
    heroImageAlt: 'Bowl of tom kha gai coconut chicken soup with cilantro, makrut lime leaves, red chilies and lime, in a blue-and-white bowl',
    recipeImage:'images/recipes/tom-kha-gai/recipe.jpg',
    recipeImageAlt: 'Overhead view of tom kha gai in a blue bowl, topped with cilantro, makrut lime leaves, red chilies and a lime wedge',
    stepQuantityConversion:true,
    usCupFractions:true,
    ingredientFile:[
  {
    name:'COCONUT MILK',
    tag:'THE CREAMY SOUL',
    details:[
      ['Flavour','Rich, creamy, tropical, and subtly nutty.'],
      ['Best Choice','Use full-fat coconut milk for a richer, creamier broth.'],
      ['Temperature Control','Never let coconut milk come to a hard, rolling boil. High heat can destabilize the fat-and-water emulsion, causing the broth to separate and look oily or curdled. Keep the heat low once the coconut milk is added.'],
      ['Substitute','Lite coconut milk can be used instead of full-fat coconut milk, but the broth will be less rich. Since lite coconut milk contains more water, reduce the added water or chicken stock by about 25% of the amount of coconut milk used to help keep the soup from becoming too thin.']
    ]
  },
  {
    name:'GALANGAL',
    tag:'THE SIGNATURE AROMATIC',
    details:[
      ['Flavour','Woody, citrusy, piney, and distinctly peppery. Its flavour is quite different from ordinary ginger.'],
      ['Where to Find','Look in Toronto Asian grocery stores such as Best Fresh Foods, Nations, Chinatown markets, and T&T.'],
      ['Substitute','Fresh ginger with a little extra lemongrass can approximate some of its aromatic qualities. Ginger brings a sharper, biting heat, while galangal has a rounder, more botanical aroma that defines Tom Kha.'],
      ['Storage','Wrap fresh galangal loosely and freeze for longer storage. Keep dried galangal in an airtight container in a cool, dark place.']
    ]
  },
  {
    name:'MAKRUT LIME LEAVES',
    tag:'THE CITRUS PERFUME',
    details:[
      ['Flavour','Intensely citrusy, floral, sweet, and aromatic.'],
      ['Best Choice','Fresh makrut lime leaves offer the most vibrant fragrance.'],
      ['Pro Technique','Tear or gently bruise the leaves with your hands before adding them to the pot. This helps release their aromatic oils and infuse the broth.'],
      ['Where to Find','Look in Toronto Asian grocery stores such as Best Fresh Foods, Nations, Chinatown markets, and T&T.'],
      ['Substitute','Fresh lime zest adds some citrus aroma, but cannot fully replace the distinctive fragrance of makrut lime leaves.'],
      ['Storage','Freeze fresh leaves in an airtight bag so you can use them whenever needed. Dried leaves can also be stored in an airtight container.']
    ]
  },
  {
    name:'LEMONGRASS',
    tag:'THE LEMON IMPERSONATOR',
    details:[
      ['Flavour','Bright, citrusy, grassy, and refreshing.'],
      ['Substitute','Frozen or pre-minced lemongrass is a convenient alternative when fresh stalks are unavailable. Use about 1½ tbsp (8–10g) of finely minced lemongrass in place of 1 fresh stalk.'],
      ['Storage','Refrigerate fresh stalks for about a week or freeze them for longer storage.'],
    ]
  }
],
    ingredients:[
      {group:'CHICKEN & COCONUT BASE'},
      {amount:227,unit:'g',imperialAmount:0.5,imperialUnit:'lb',item:'Chicken thighs, boneless, skinless'},
      {amount:150,unit:'g',imperialAmount:1,imperialUnit:'cup',item:'Mushrooms'},
      {amount:400,unit:'ml',imperialAmount: 1.6,imperialUnit:'cup',item:'Coconut milk'},
      {amount: 250,unit:'ml',imperialAmount:1,imperialUnit:'cup',item:'Water or chicken stock'},
      {group:'AROMATICS'},
      {amount:30,unit:'g',imperialMinAmount:10,imperialMaxAmount:12,imperialMinUnit:'slices',imperialMaxUnit:'slices',item:'Galangal, thinly sliced',compactRange:true},
      {minAmount:1,maxAmount:2,unit:'stalks',imperialMinAmount:1,imperialMaxAmount:2,imperialMinUnit:'stalks',imperialMaxUnit:'stalks',item:'Lemongrass, bruised and cut into pieces',compactRange:true},
      {minAmount:4,maxAmount:5,unit:'leaves',imperialMinAmount:4,imperialMaxAmount:5,imperialMinUnit:'leaves',imperialMaxUnit:'leaves',item:'Makrut lime leaves, rehydrated if dried',compactRange:true},
      {amount:70,unit:'g',imperialAmount:0.5,imperialUnit:'medium',item:'Onion, sliced'},
      {amount:5,unit:'g',imperialAmount:1,imperialUnit:'clove',item:'Garlic, lightly crushed'},
      {minAmount:2,maxAmount:4,unit:'',imperialMinAmount:2,imperialMaxAmount:4,imperialMinUnit:'',imperialMaxUnit:'',item:'Fresh chilies, lightly crushed',compactRange:true},
      {group:'SEASONING'},
      {amount:30,unit:'ml',imperialAmount:2,imperialUnit:'tbsp',item:'Fish sauce'},
      {amount:30,unit:'ml',imperialAmount:2,imperialUnit:'tbsp',item:'Fresh lime juice'},
      {amount:4,unit:'g',imperialAmount:1,imperialUnit:'tsp',item:'Palm sugar or granulated sugar'},
      {minAmount:2,maxAmount:3,unit:'g',imperialMinAmount:0.25,imperialMaxAmount:0.5,imperialMinUnit:'tsp',imperialMaxUnit:'tsp',item:'Salt',compactRange:true},
      {group:'TOPPING (OPTIONAL)'},
      {unit:'',item:'Fresh cilantro'}
    ],
    stats:{prep:'10 mins',cook:'20 mins',total:'30 mins',serves:'2–3',quiet:'⭐⭐⭐⭐☆'},
    steps:[
      {number:'01',
        stepImageAlts: ['Makrut lime leaves, red chilies, galangal, sliced onion and mushrooms on a wooden cutting board', 'Aromatics, onion, galangal and red chilies simmering in broth in a saucepan'],title:'BUILD THE AROMATIC BROTH',clock:'11:21 PM',paragraphs:[
        'If using dried {{qty:Makrut Lime Leaves, Rehydrated if Dried}} makrut lime leaves, soak them in hot water for 5–10 mins. Drain and gently tear them.',
        'Thinly slice {{qty:Galangal, Thinly Sliced}} galangal. Remove the tough outer layers from {{qty:Lemongrass, Bruised and Cut Into Pieces}} lemongrass stalks, bruise them with the back of a knife, and cut them into 5–6 cm pieces.',
        'If using minced lemongrass instead, measure 1½ tbsp.',
        'Add {{qty:Water or Chicken Stock}} water or chicken stock, galangal, lemongrass, makrut lime leaves, {{qty:Onion, Sliced}} onion, {{qty:Garlic, Lightly Crushed}} garlic, and {{qty:Fresh Chilies, Lightly Crushed}} fresh chilies to a saucepan.',
        'Bring to a gentle simmer over medium heat and cook for 5–10 mins, until the broth smells deeply aromatic.'
      ],stepImages:['images/recipes/tom-kha-gai/step-01-01.jpg','images/recipes/tom-kha-gai/step-01-02.jpg']},
      {number:'02',
        stepImageAlts: ['Raw chicken thigh pieces added to the broth with mushrooms', 'Chicken simmered until just cooked through in the aromatic broth', 'Creamy coconut milk broth with mushrooms, chicken and a red chili'],title:'COOK THE CHICKEN & COCONUT',clock:'11:33 PM',paragraphs:[
        'Cut {{qty:Chicken thighs, boneless, skinless}} chicken thighs into bite-sized pieces.',
        'Add the chicken thighs to the aromatic broth and simmer until just cooked through.',
        'Add {{qty:Mushrooms}} mushrooms and cook for another 2–3 mins.',
        'Pour in {{qty:Coconut Milk}} coconut milk. Reduce the heat to low and warm gently.',
        'Do not let the coconut milk boil aggressively. This prevents the coconut milk emulsion from splitting.'
      ],stepImages:['images/recipes/tom-kha-gai/step-02-01.jpg','images/recipes/tom-kha-gai/step-02-02.jpg','images/recipes/tom-kha-gai/step-02-03.jpg']},
      {number:'03',
        stepImageAlts: ['Tom kha gai in the pot topped with fresh cilantro', 'Bowl of tom kha gai with chicken, cilantro, makrut lime leaves, red chilies and a lime wedge'],title:'SEASON & FINISH',clock:'11:41 PM',paragraphs:[
        'Stir in {{qty:Fish Sauce}} fish sauce and {{qty:Palm Sugar or Granulated Sugar}} palm sugar or granulated sugar, plus {{qty:Salt}} salt if the broth needs it. Turn off the heat.',
        'Add {{qty:Fresh Lime Juice}} fresh lime juice.',
        'Taste and adjust with a little more fish sauce for saltiness, lime juice for acidity, or sugar if the flavours feel too sharp.',
        'Finish with fresh cilantro.'
      ],stepImages:['images/recipes/tom-kha-gai/step-03-01.jpg','images/recipes/tom-kha-gai/step-03-02.jpg']}
    ],
    notes:[
      ['The Lime Trick','Makrut Lime Leaf gives the soup its floral citrus aroma, while Fresh Lime Juice brings the sharp acidity. Add the juice after turning off the heat to keep that fresh citrus character.'],
      ['Galangal Matters','Ginger is an acceptable emergency substitute, but fresh Galangal gives a distinctly peppery, floral flavour that makes the soup taste much more like Tom Kha.'],
      ['Toronto Pantry Reality','Fresh Galangal and Lemongrass are easy to find at Toronto Asian grocery stores, while dried Makrut Lime Leaves are useful when you want to make this on a random midnight without another grocery run. If you buy fresh galangal or lime leaves and have extra, freeze them immediately!'],
      ['Do you Eat the Herbs?', 'Just like bay leaves in Western cooking, lemongrass, galangal, and makrut lime leaves are used to infuse the broth. They are generally left in the bowl for rustic presentation, but you do not eat the tough stalks or thick galangal pieces.']
    ],
    finePrint:{
      'BEST EATEN':'Fresh, while the aromatics are fragrant and the lime flavour is bright.',
      'MAKE AHEAD':'Yes. If possible, add the fresh lime juice just before serving rather than before storing.',
      'STORAGE':'Refrigerate in an airtight container for up to 3 days.',
      'FREEZER':'Freezing may cause the coconut broth to separate and the mushrooms to soften. Stir well after reheating.',
      'REHEAT':'Reheat gently on the stovetop or in the microwave. Avoid bringing the soup to a hard boil.'
    },
    tags:['Internet Find', 'Soups', 'Thai', 'Tom Kha Gai', 'Coconut Chicken Soup', 'Chicken', 'Coconut Milk', 'Galangal', 'Lemongrass', 'Makrut Lime Leaves', 'Mushrooms', 'Quick Dinner'],mainIngredients:['Chicken Thighs', 'Coconut Milk', 'Galangal', 'Lemongrass', 'Makrut Lime Leaves', 'Mushrooms'],
    usualsCategory: ''
  },

  {
    slug:'sweet-chili-peanut-chicken',
    title:'Crispy Sweet Chili Peanut Chicken',
    seoTitle:'Sweet Chili Peanut Chicken',
    dish:'Crispy Chicken with Sweet Chili Peanut Sauce',
    source:'Memory',
    cuisine:'Thai',
    course:'Main Dishes',
    courseDisplay:'Main Dishes',
    categories:['Main Dishes'],
    dateAdded:'2026-10-08',
    timeStamp:'10:15 PM',
    description:'Quick 25-minute one-pan sweet chili peanut chicken with crispy cornstarch-coated chicken thighs tossed in a sweet, tangy, spicy peanut butter sauce.',
    story:`I first fell in love with the combination of sweet chili sauce and peanuts in Thailand. They were served alongside crispy Thai fish cakes (Tod Mun Pla), and honestly, I think I enjoyed the sauce just as much as the fish cakes, if not more.

It was sweet, tangy, a little spicy, and had that nice crunch from the crushed peanuts. Such a simple combination, but I couldn’t stop thinking about it even after I got back home.

Thailand isn’t exactly around the corner from Toronto, and going back just for that sauce wasn’t really an option. So one night, with some chicken sitting in the fridge, I started wondering if I could bring those flavours into a dish of my own.

I decided to give it a try.

This isn’t a traditional Thai dish, and I’m not trying to recreate the original fish cakes. I just wanted to bring back a flavour I really liked and see what I could make with it.

And that’s how this recipe came about. Sometimes, it’s not the dish itself that stays with you, but a flavour you just can’t forget.`,
    heroImage:'images/recipes/sweet-chili-peanut-chicken/hero.jpg',
    heroImageAlt: 'Crispy sweet chili peanut chicken garnished with cilantro and crushed peanuts on a black plate',
    recipeImage:'images/recipes/sweet-chili-peanut-chicken/recipe.jpg',
    recipeImageAlt: 'Crispy sweet chili peanut chicken with cilantro and crushed peanuts on a black plate',
    stepQuantityConversion:true,
    usCupFractions:true,
    ingredientFile:[
  {
    name:'100% PEANUT BUTTER',
    tag:'THE NUTTY HEART',
    details:[
      ['Flavour','Rich, nutty, roasted, and creamy.'],
      ['Best Choice','Use smooth peanut butter made from 100% peanuts, with no added sugar.'],
      ['Why Here','Adds concentrated roasted-peanut flavour and creates a creamy, glossy sauce without the need for a separate peanut sauce.'],
      ['Substitute','Other smooth nut butters, such as almond or cashew butter, can work, although the flavour will be different.'],
      ['Midnight Fix', 'If using classic peanut butter with added sugar (like Kraft, Skippy, or Jif), reduce the sugar in the recipe by half (or to taste), and cut the added salt. Since standard commercial spreads already contain sugar and oil, tasting the sauce as you whisk keeps it from becoming cloyingly sweet.']
    ]
  },
  {
    name:'SAMBAL OELEK',
    tag:'THE CONTROLLED HEAT',
    details:[
      ['Flavour','Fresh chili heat with a slightly tangy edge.'],
      ['Best Choice','Choose a simple chili paste with minimal added ingredients.'],
      ['Why Here','Provides a clean chili kick without making the peanut sauce overwhelmingly spicy.'],
      ['Substitute','Use the same amount of mild chili paste. Finely minced fresh red chili can also be used in the same amount, although it will have a fresher flavour and a slightly different texture. Adjust the amount to taste.']
    ]
  },
  {
    name:'RICE VINEGAR',
    tag:'THE FLAVOUR BALANCER',
    details:[
      ['Flavour','Clean, mild acidity.'],
      ['Best Choice','Use plain, unseasoned rice vinegar.'],
      ['Why Here','Cuts through the richness of peanut butter and balances the sweetness of sugar, keeping the sauce from tasting too heavy.'],
      ['Substitute','White vinegar can work. Start with slightly less, then adjust to taste.']
    ]
  }
],
    ingredients:[
      {group:'CRISPY CHICKEN'},
      {amount:454,unit:'g',imperialAmount:1,imperialUnit:'lb',item:'Chicken thighs, cut into bite-sized pieces'},
      {amount:24,unit:'g',imperialAmount:3,imperialUnit:'tbsp',item:'Cornstarch'},
      {amount:3,unit:'g',imperialAmount:0.5,imperialUnit:'tsp',item:'Salt'},
      {amount:1,unit:'g',imperialAmount:0.25,imperialUnit:'tsp',item:'Black pepper'},
      {amount:30,unit:'ml',imperialAmount:2,imperialUnit:'tbsp',item:'Neutral oil, for pan-frying'},
      {group:'SWEET CHILI PEANUT SAUCE'},
      {amount:32,unit:'g',imperialAmount:2,imperialUnit:'tbsp',item:'100% peanut butter'},
      {amount:45,unit:'ml',imperialAmount:3,imperialUnit:'tbsp',item:'Water'},
      {amount:30,unit:'ml',imperialAmount:2,imperialUnit:'tbsp',item:'Rice vinegar'},
      {amount:25,unit:'g',imperialAmount:2,imperialUnit:'tbsp',item:'Granulated sugar'},
      {amount:5,unit:'ml',imperialAmount:1,imperialUnit:'tsp',item:'Soy sauce'},
      {amount:5,unit:'g',imperialAmount:1,imperialUnit:'tsp',item:'Sambal oelek'},
      {amount: 5.5,unit:'g',imperialAmount: 2,imperialUnit:'tsp',item:'Garlic, finely grated'},
      {amount:5,unit:'g',imperialAmount:1,imperialUnit:'tsp',item:'Fresh ginger, finely grated'},
      {amount:5,unit:'ml',imperialAmount:1,imperialUnit:'tsp',item:'Sesame oil'},
      {amount:1,unit:'pinch',imperialAmount:1,imperialUnit:'pinch',item:'Salt, or to taste'},
      {group:'GARNISH'},
      {unit:'',item:'Roasted peanuts, roughly crushed'},
      {unit:'',item:'Fresh cilantro, chopped'},
      {unit:'',item:'1–2 lime wedges'}
    ],
    stats:{prep:'10 mins',cook:'15 mins',total:'25 mins',serves:'2',quiet:'⭐⭐⭐☆☆'},
    steps:[
      {number:'01',
        stepImageAlts: ['Raw chicken thigh pieces with cornstarch, salt and pepper in a glass bowl', 'Chicken pieces evenly coated in cornstarch in a glass bowl', 'Cornstarch-coated chicken pieces laid out in a nonstick skillet before frying', 'Chicken pieces fried golden and crispy in the skillet'],title:'CRISP THE CHICKEN',clock:'10:15 PM',paragraphs:[
        'Pat the {{qty:Chicken thighs, cut into bite-sized pieces}} chicken thighs dry and cut them into bite-sized pieces.',
        'Toss the chicken with the {{qty:CRISPY CHICKEN::Cornstarch}} cornstarch, {{qty:CRISPY CHICKEN::Salt}} salt, and {{qty:Black pepper}} black pepper until evenly coated.',
        'Heat the {{qty:Neutral oil, for pan-frying}} neutral oil in a large skillet over medium-high heat.',
        'Arrange the chicken in a single layer. Cook for 3–4 mins per side until golden and crisp. Work in batches if needed.',
        'Transfer the chicken to a plate, leaving some of the remaining oil in the skillet.'
      ],stepImages:['images/recipes/sweet-chili-peanut-chicken/step-01-01.jpg','images/recipes/sweet-chili-peanut-chicken/step-01-02.jpg','images/recipes/sweet-chili-peanut-chicken/step-01-03.jpg','images/recipes/sweet-chili-peanut-chicken/step-01-04.jpg']},
      {number:'02',
        stepImageAlts: ['Minced garlic, ginger and sambal oelek sizzling in an empty skillet', 'Thick, glossy peanut sweet chili sauce in the skillet'],title:'BUILD THE SAUCE',clock:'10:25 PM',paragraphs:[
        'Reduce the heat to medium-low.',
        'Add the {{qty:Sambal oelek}} sambal oelek, {{qty:Garlic, finely grated}} garlic, and {{qty:Fresh ginger, finely grated}} fresh ginger to the skillet. Sauté for 20–30 seconds, stirring gently. Do not let the garlic burn.',
        'Add the {{qty:100% peanut butter}} peanut butter, {{qty:Water}} water, {{qty:Rice vinegar}} rice vinegar, {{qty:Granulated sugar}} granulated sugar, {{qty:Soy sauce}} soy sauce, and {{qty:SWEET CHILI PEANUT SAUCE::Salt, or to taste}} salt.',
        'Stir for 1–2 mins until the sauce becomes smooth and glossy.',
        'Stir in the {{qty:Sesame oil}} sesame oil.',
        'Taste and adjust the seasoning. Add a little more salt only if needed. If the sauce is too thick, add water a teaspoon at a time.'
      ],stepImages:['images/recipes/sweet-chili-peanut-chicken/step-02-01.jpg','images/recipes/sweet-chili-peanut-chicken/step-02-02.jpg']},
      {number:'03',
        stepImageAlts: ['Crispy chicken returned to the skillet and being tossed in the sauce', 'Chicken pieces fully coated in a glossy peanut sauce in the skillet'],title:'COAT THE CHICKEN',clock:'10:29 PM',paragraphs:[
        'Return the crispy chicken to the skillet.',
        'Toss gently for 1–2 mins until the pieces are evenly coated.',
        'If the sauce is too thick, add {{fixed:1–2 tsp / 5–10 ml}} water and toss again. This is extra adjustment water, separate from the sauce water listed in the ingredients.',
        'Remove from the heat once the chicken is coated in the glossy sauce.'
      ],stepImages:['images/recipes/sweet-chili-peanut-chicken/step-03-01.jpg','images/recipes/sweet-chili-peanut-chicken/step-03-02.jpg']},
      {number:'04',
        stepImageAlts: ['Sweet chili peanut chicken on a white plate with crushed peanuts, cilantro and a lime wedge'],title:'GARNISH & SERVE',clock:'Optional',paragraphs:[
        'Sprinkle with roughly crushed roasted peanuts and chopped cilantro.',
        'Serve with lime wedges for squeezing over the chicken just before eating.'
      ],stepImages:[]}
    ],
    notes:[
      ['Building the Sweet Chili Base','Instead of using bottled Thai sweet chili sauce, this recipe builds a quick version from vinegar, sugar, chili, garlic, and seasonings. Peanut butter adds a creamy, nutty twist.'],
      ['Keeping It Mild','The sambal provides a gentle chili kick rather than dominating the sauce. Add a little more if you prefer a spicier finish.'],
      ['Crispy First, Sauce Second','Cook the chicken until golden before making the sauce. Coating it too early would prevent the chicken from developing its crisp exterior.'],
      ['The One-Pan Midnight Rule','The chicken and sauce are made in the same skillet. Less cleanup means more time to enjoy dinner.']
    ],
    finePrint:{
      'BEST EATEN':'Immediately after cooking, while the chicken is at its crispest.',
      'MAKE AHEAD':'Yes. Prepare the components ahead, then cook the chicken and combine it with the sauce just before serving.',
      'STORAGE':'Refrigerate leftovers in an airtight container for 3–4 days.',
      'FREEZER':'Freezing may reduce the coating’s crispness. If freezing, store the chicken and sauce separately.',
      'REHEAT':'Reheat in the oven or air fryer to restore some crispness. The microwave is convenient but will soften the coating.'
    },
    tags:['Main Dishes', 'Thai', 'Chicken', 'Chicken Thighs', 'Peanut Butter', 'Peanuts', 'Sweet Chili', 'One Pan', 'Quick Dinner', '25 minutes'],
    mainIngredients:['Chicken Thighs', 'Peanut Butter', 'Peanuts', 'Rice Vinegar', 'Sambal Oelek', 'Garlic', 'Ginger'],
    usualsCategory:''
  },
{
  slug: 'moms-hamburg-steak',
  title: 'Japanese Hamburg Steak (Hambāgu)',
  description: 'Juicy Japanese hamburg steak (hambāgu) made with a 6:4 beef and pork mix and simmered in a rich, sweet-savoury ketchup, Worcestershire, and soy sauce glaze.',
  source: 'Memory',
  dish: 'Japanese Hamburg Steak',
  cuisine: 'Japanese',
  course: 'Main Dishes',
  courseDisplay: 'Main Dishes',
  categories: ['Main Dishes'],
  mainIngredients:['Ground Beef', 'Ground Pork', 'Onion', 'Eggs', 'Breadcrumbs', 'Milk'],
  dateAdded: '2026-10-08',
  timeStamp: '1:15 AM',

  story: `In Japan, hamburg steak (Hambāgu/ハンバーグ) is one of those dishes that feels like “haha no aji” (母の味) — literally, “the taste of mother.” It’s that familiar, nostalgic taste we associate with home and childhood.

For me, hamburg steak is one of the dishes my mom used to make. When I was younger, I never really thought much about it. It was just hamburg steak — something that appeared on the dinner table.

But looking back, it’s actually not the easiest dish to make. You have to chop the onion, knead the meat, shape each patty, cook them without drying them out, and then make the sauce. There’s definitely some work involved. And yet, my mom made it.

Maybe that’s what haha no aji really means. Not that every mom made the same dish, but that somewhere along the way, an ordinary meal becomes a taste you remember. And the hamburg steak you make for your own family might just become their favourite, the one they remember most.

You might be more familiar with Salisbury steak, which is often served with a rich mushroom gravy. Japanese hamburg steak is a close cousin, but the biggest difference is the sauce: instead of mushroom gravy, it’s coated in a sweet, savoury, and tangy Japanese-style demi-glace sauce (デミグラスソース) made with ketchup, Worcestershire sauce, and soy sauce.

The patty is soft and bouncy, with a golden crust on the outside and plenty of juicy, savoury flavour in every bite!`,

  heroImage: 'images/recipes/moms-hamburg-steak/hero.jpg',
    heroImageAlt: 'Japanese hamburg steak with glossy brown sauce and fresh lettuce on a white plate',
  recipeImage: 'images/recipes/moms-hamburg-steak/recipe.jpg',
    recipeImageAlt: 'Japanese hamburg steak with brown sauce and green lettuce on a white plate over a blue patterned cloth',
  stepQuantityConversion: true,
  usCupFractions: true,

  ingredientFile: [
    {
      name: 'GROUND MEAT (BEEF & PORK MIX)',
      tag: 'The Juicy Foundation',
      details: [
        ['WHY 6:4 RATIO?', 'A 6:4 ratio of ground beef to ground pork gives you a nice balance of flavour and juiciness. Beef brings a deep, savoury flavour, while pork adds fat and tenderness to keep the patties moist.'],
        ['SUBSTITUTE', 'You can use any ratio of ground beef and pork, or even 100% regular ground beef or 100% ground pork. If using beef, avoid extra-lean ground beef, as it may make the patties dry.']
      ]
    },
    {
      name: 'BREADCRUMBS',
      tag: 'The Stale Bread Secret',
      details: [
        ['WHY HERE', 'Breadcrumbs absorb the milk and help keep the meat juices in the patties, making them soft and tender.'],
        ['SUBSTITUTE', 'You can use the same amount of panko, finely grated stale bread, crushed saltine crackers, or oatmeal. Leftover cooked white rice can also work as a binder, although it will give the patties a slightly different texture.'],
        ['MIDNIGHT FIX', 'If you have stale or hard bread sitting around, grate or pulse it into crumbs. It works just as well as store-bought breadcrumbs.']
      ]
    },
    {
      name: 'ONION',
      tag: 'The Moisture & Texture Booster',
      details: [
        ['BEST CHOICE', 'Yellow onion.'],
        ['WHY HERE', 'Adding finely chopped raw onion saves prep time. As the patties cook, the onion softens and releases its natural sweetness, adding moisture and a pleasant texture.'],
        ['SUBSTITUTE', 'Use the same amount of finely minced shallots, white onion, or red onion.']
      ]
    },
    {
      name: 'GROUND NUTMEG',
      tag: 'The Flavour Elevator',
      details: [
        ['WHY HERE', 'Nutmeg adds warmth and a subtle aromatic depth that complements the meat and gives the patties a classic Japanese yoshoku flavour.'],
        ['SUBSTITUTE', 'Use the same amount of ground allspice, or simply leave it out and add an extra pinch of black pepper if desired.']
      ]
    },
    {
      name: 'WORCESTERSHIRE SAUCE',
      tag: 'The Umami Depth',
      details: [
        ['WHY HERE', 'Adds a concentrated tangy, spiced depth that brings the ketchup and soy sauce together into a rich Japanese-style demi-glace sauce.'],
        ['SUBSTITUTE', 'Use the same amount of tonkatsu sauce or A.1. steak sauce. Alternatively, use half the amount of extra soy sauce with a pinch of sugar.']
      ]
    },
    {
      name: 'KETCHUP',
      tag: 'The Sweet-Tangy Base',
      details: [
        ['WHY HERE', 'Forms the glossy, slightly sweet and tangy base of the pan sauce.'],
        ['SUBSTITUTE', 'To replace 4 tbsp (60 ml) of ketchup, mix 2 tbsp (30 ml) tomato paste with 2 tbsp (30 ml) water and a pinch of sugar.']
      ]
    },
    {
      name: 'SAKE (JAPANESE RICE WINE)',
      tag: 'The Pan Deglazer',
      details: [
        ['WHY HERE', 'Helps lift the browned bits from the pan while adding a mild sweetness that balances the acidity of the ketchup and Worcestershire sauce.'],
        ['SUBSTITUTE', 'Use the same amount of water, dry white wine, or Chinese Shaoxing wine. Water gives a slightly lighter flavour, but it works perfectly well in this rich sauce.']
      ]
    }
  ],

  ingredients: [
    { group: 'HAMBURG STEAK' },
    { amount: 272, unit: 'g', imperialAmount: 0.625, imperialUnit: 'lb', item: 'Ground beef (regular or lean)' },
    { amount: 182, unit: 'g', imperialAmount: 0.375, imperialUnit: 'lb', item: 'Ground pork (regular or lean)' },
    { amount: 120, unit: 'g', imperialAmount: 1, imperialUnit: 'cup', item: 'Onion, finely chopped' },
    { amount: 57, unit: 'g', imperialAmount: 1, imperialUnit: 'large', item: 'Egg' },
    { amount: 45, unit: 'g', imperialAmount: 3/4, imperialUnit: 'cup', item: 'Breadcrumbs' },
    { amount: 62.5, unit: 'ml', imperialAmount: 0.25, imperialUnit: 'cup', item: 'Milk' },
    { amount: 6, unit: 'g', imperialAmount: 1, imperialUnit: 'tsp', item: 'Salt' },
    { amount: 1, unit: 'g', imperialAmount: 0.25, imperialUnit: 'tsp', item: 'Black pepper' },
    { amount: 0.5, unit: 'g', imperialAmount: 0.125, imperialUnit: 'tsp', item: 'Ground nutmeg' },
    { unit: '', item: 'Neutral oil, for greasing' },
    { unit: '', item: 'Sake or water, for steaming' },

    { group: 'JAPANESE-STYLE “DEMI-GLACE” SAUCE' },
    { amount: 62.5, unit: 'ml', imperialAmount: 0.25, imperialUnit: 'cup', item: 'Sake' },
    { amount: 62.5, unit: 'ml', imperialAmount: 0.25, imperialUnit: 'cup', item: 'Ketchup' },
    { amount: 30, unit: 'ml', imperialAmount: 2, imperialUnit: 'tbsp', item: 'Worcestershire sauce' },
    { amount: 25, unit: 'g', imperialAmount: 2, imperialUnit: 'tbsp', item: 'Granulated sugar' },
    { amount: 30, unit: 'ml', imperialAmount: 2, imperialUnit: 'tbsp', item: 'Soy sauce' }
  ],

  stats: { prep: '15 mins', cook: '15 mins', total: '30 mins', serves: '4', quiet: '⭐⭐⭐☆☆' },

  steps: [
    {
      number: '01',
        stepImageAlts: ['Ground beef in a glass mixing bowl', 'Ground beef and pork mixed into a sticky, cohesive mass in the bowl', 'Meat mixture with egg, minced onion and breadcrumbs added in the bowl', 'Hamburg steak mixture fully combined in a glass bowl'],
      title: 'KNEAD & MIX',
      clock: '1:15 AM',
      paragraphs: [
        'In a bowl, mix chilled {{qty:Hamburg Steak::Ground beef (regular or lean)}} ground beef, chilled {{qty:Hamburg Steak::Ground pork (regular or lean)}} ground pork, and {{qty:Hamburg Steak::Salt}} salt thoroughly until sticky and cohesive.',
        'Add {{qty:Hamburg Steak::Egg}} egg, {{qty:Hamburg Steak::Breadcrumbs}} breadcrumbs, {{qty:Hamburg Steak::Milk}} milk, {{qty:Hamburg Steak::Onion, finely chopped}} finely chopped onion, {{qty:Hamburg Steak::Black pepper}} black pepper, and {{qty:Hamburg Steak::Ground nutmeg}} ground nutmeg. Mix just until combined.'
      ],
      stepImages: [
        'images/recipes/moms-hamburg-steak/step-01-01.jpg',
        'images/recipes/moms-hamburg-steak/step-01-02.jpg',
        'images/recipes/moms-hamburg-steak/step-01-03.jpg',
        'images/recipes/moms-hamburg-steak/step-01-04.jpg'
      ]
    },
    {
      number: '02',
        stepImageAlts: ['Four shaped hamburg steak patties on a wooden cutting board', 'Four patties seared brown on one side in a skillet'],
      title: 'SHAPE & SEAR',
      clock: '1:23 AM',
      paragraphs: [
        'Divide the mixture into 4 equal portions. Toss each portion gently between your hands a few times to release trapped air, then shape into smooth ovals and press a shallow dimple into the centre of each patty.',
        'Heat a little neutral oil in a skillet over medium heat. Sear the patties for 2–3 mins per side until deep golden brown.'
      ],
      stepImages: [
        'images/recipes/moms-hamburg-steak/step-02-01.jpg',
        'images/recipes/moms-hamburg-steak/step-02-02.jpg'
      ]
    },
    {
      number: '03',
        stepImageAlts: ['Patties steaming under a glass lid in the skillet'],
      title: 'STEAM & REST',
      clock: '1:30 AM',
      paragraphs: [
        'Pour a splash of sake or water into the skillet and cover immediately with a lid. Reduce heat to medium-low and steam gently for 5–7 mins until cooked through to the centre.',
        'Transfer the patties to a warm plate and let rest for 3–5 mins. Keep the skillet unwashed for the sauce.'
      ],
      stepImages: [
        'images/recipes/moms-hamburg-steak/step-03-01.jpg'
      ]
    },
    {
      number: '04',
        stepImageAlts: ['Glossy brown ketchup and Worcestershire sauce simmering in the skillet', 'Hamburg steak with brown sauce and a side of green lettuce on a white plate'],
      title: 'MAKE THE “DEMI-GLACE” SAUCE',
      clock: '1:37 AM',
      paragraphs: [
        'In the same skillet, add {{qty:Japanese-Style “Demi-Glace” Sauce::Sake}} sake, {{qty:Japanese-Style “Demi-Glace” Sauce::Ketchup}} ketchup, {{qty:Japanese-Style “Demi-Glace” Sauce::Worcestershire sauce}} Worcestershire sauce, {{qty:Japanese-Style “Demi-Glace” Sauce::Granulated sugar}} granulated sugar, and {{qty:Japanese-Style “Demi-Glace” Sauce::Soy sauce}} soy sauce.',
        'Simmer for 1–2 mins over medium-low heat while scraping up the browned pan drippings until thickened and glossy. Spoon generously over the warm hamburg steaks.'
      ],
      stepImages: [
        'images/recipes/moms-hamburg-steak/step-04-01.jpg'
      ]
    }
  ],

  notes: [
    ['CHILLED MEAT & SALT FOR JUICINESS', 'Mixing cold meat with salt first helps develop myosin, a meat protein that makes the mixture sticky and helps the patties hold together.'],
    ['CATCH-BALL MOTION TO PREVENT CRACKS', 'Gently tossing the mixture between your hands helps remove air pockets and create smoother patties, reducing the chance of cracks as they cook.'],
    ['STEAMING WITH WATER OR SAKE', 'Hamburg patties are thick, so searing alone may brown the outside before the centre is cooked. Adding a splash of water or sake and covering the skillet helps cook the inside gently.'],
    ['STALE BREADCRUMB HACK', 'If you have hard, stale bread on hand, grate it into crumbs. Crushed crackers, oatmeal, or leftover cooked white rice can also help bind the patties when you are out of breadcrumbs.'],
    ['SAVE THE PAN FOND', 'Don’t wash the skillet after searing! The browned bits left behind add flavour to the sauce when you scrape them up with the liquid.']
  ],

  finePrint: {
    'BEST EATEN': 'Fresh, while warm.',
    'MAKE AHEAD': 'Shape the patties up to 1 day ahead. Cover and refrigerate.',
    'STORAGE': 'Refrigerate in an airtight container for up to 3 days.',
    'FREEZER': 'Freeze cooked patties in an airtight, freezer-safe container for up to 3 months for best quality. Cool promptly before freezing and thaw in the refrigerator before reheating.',
    'REHEAT': 'Reheat covered in a pan with a splash of water, or gently in the microwave.'
  },

  tags: ['Memory', 'Main Dishes', 'Japanese', 'Hamburg Steak', 'Hambagu', 'Ground Beef', 'Ground Pork', 'Ground Meat', 'Demi-Glace Sauce', 'Comfort Food', 'Freezer Friendly'],
  usualsCategory: ''
 },
  {
    slug: 'silky-cheesecake',
    title: 'Silky Baked Cheesecake',
    description: 'Smooth, silky baked cheesecake made with cream cheese, sour cream, and whipping cream in a water bath—inspired by Haruki Murakami’s Norwegian Wood.',
    source: 'Book',
    original: 'Norwegian Wood (1987) by Haruki Murakami',
    dish: 'Baked Cheesecake',
    cuisine: 'American',
    course: 'Baking',
    courseDisplay: 'Baking, Desserts',
    mainIngredients:['Cream Cheese', 'Sour Cream', 'Whipping Cream', 'Eggs', 'Lemon Juice', 'Cornstarch'],
    categories: ['Baking', 'Desserts'],
    dateAdded: '2026-10-10',
    timeStamp: '10:10 PM',
    heroImage: 'images/recipes/silky-cheesecake/hero.jpg',
    heroImageAlt: 'Slices of silky Japanese-style cheesecake on a black slate board with a fork',
    recipeImage: 'images/recipes/silky-cheesecake/recipe.jpg',
    recipeImageAlt: 'Slices of silky baked cheesecake arranged on a black slate board',
    story: `In Haruki Murakami’s *Norwegian Wood*, there’s a memorable scene where Midori changes her mind about strawberry shortcake and considers having either chocolate mousse or cheesecake instead. That little moment somehow stayed with me, and it made me think about cheesecake.

If I had been in her place, I think I would have chosen cheesecake. And that’s exactly what inspired me to make this one.

For this recipe, I wanted to make a cheesecake that was rich and creamy, but not too dense or heavy. Something with a smooth, almost silky texture that you can enjoy one slice at a time — and that makes you want just one more bite.

The cream cheese gives it its richness, while sour cream and a little lemon juice add a gentle tang that balances everything out. Baking it slowly in a water bath helps keep the texture soft and delicate.

Once chilled, it holds its shape beautifully. But with each bite, it’s wonderfully creamy and almost melts in your mouth.

I may not know whether Midori would have chosen this one, but how about you? If cheesecake is your answer, I hope you’ll give it a try tonight!`,
    ingredientFile: [
      {
        name: 'CREAM CHEESE',
        tag: 'THE UNQUESTIONABLE STAR',
        details: [
          ['FLAVOUR', 'Smooth, rich, milky, and slightly tangy, with a subtle salty note.'],
          ['BEST CHOICE', 'Full-fat cream cheese for a richer flavour and creamier texture.'],
          ['No Substitute (unfortunately)', 'There is no substitute for the main character!'],
          ['STORAGE', 'Keep refrigerated. For this recipe, bring it to room temperature before using to prevent lumps.']
        ]
      },
      {
        name: 'SOUR CREAM',
        tag: 'THE REFINING TANG',
        details: [
          ['FLAVOUR', 'Creamy with a pleasant tang that balances the richness of the cheese and creates a lighter finish.'],
          ['BEST CHOICE', 'Full-fat sour cream for a creamy texture and balanced tanginess.'],
          ['WHY HERE', 'Adds pleasant acidity to cut through the heavy milk fat of cream cheese, preventing the cake from feeling cloying.'],
          ['SUBSTITUTE', 'The same amount of plain Greek yogurt. Choose full-fat Greek yogurt if possible for the creamiest result. The cheesecake will taste slightly tangier with a somewhat lighter, less rich mouthfeel.'],
          ['STORAGE', 'Keep refrigerated. Bring close to room temperature before mixing.']
        ]
      },
      {
        name: '35% WHIPPING CREAM',
        tag: 'THE SILKY LIQUID',
        details: [
          ['FLAVOUR', 'Mild, milky, and creamy. It softens the sharpness of sour cream and contributes to a smooth, velvety mouthfeel.'],
          ['BEST CHOICE', '35% milk-fat whipping cream for a rich texture without making the cheesecake as heavy as a traditional New York-style cake.'],
          ['WHY HERE', 'Adds fluid milk fat to create a batter that bakes into a silky, custard-like texture.'],
          ['SUBSTITUTE', 'Other creams with lower fat contents can be used in the same amount, though the final cake may set slightly looser or taste less rich.'],
          ['STORAGE', 'Keep refrigerated until ready to use. Bring close to room temperature before incorporating into the batter.']
        ]
      }
    ],
    ingredients: [
      { amount: 250, unit: 'g', item: 'Cream cheese', imperialAmount: 1, imperialUnit: 'cup' },
      { amount: 87.5, unit: 'g', item: 'Granulated sugar', imperialAmount: 7, imperialUnit: 'tbsp' },
      { amount: 170, unit: 'g', item: 'Sour cream', imperialAmount: 0.75, imperialUnit: 'cup' },
      { amount: 125, unit: 'ml', item: '35% whipping cream', imperialAmount: 0.5, imperialUnit: 'cup' },
      { amount: 114, unit: 'g', item: 'Eggs', imperialAmount: 2, imperialUnit: 'large' },
      { amount: 8, unit: 'g', item: 'Cornstarch', imperialAmount: 1, imperialUnit: 'tbsp' },
      { amount: 10, unit: 'ml', imperialAmount: 2, imperialUnit: 'tsp', item: 'Lemon juice' },
      { amount: 2.5, unit: 'ml', imperialAmount: 0.5, imperialUnit: 'tsp', item: 'Vanilla extract' }
    ],
    stats: { prep: '20 mins', cook: '45–50 mins', chill: '8 hrs+', total: '9 hrs 5 mins+', serves: '6-8', pan: '9 x 5 inch / 23 x 13 cm loaf pan', quiet: '⭐⭐⭐⭐⭐' },
    showPan: true,
    showChill: true,
    stepQuantityConversion: true,
    usCupFractions: true,
    steps: [
      {
        number: '01',
        title: 'PREPARE THE INGREDIENTS',
        clock: '10:10 PM',
        paragraphs: [
          'Bring {{qty:Cream cheese}} cream cheese, {{qty:Sour Cream}} sour cream, and {{qty:Eggs}} eggs close to room temperature.',
          'Preheat your oven to 150°C / 300°F. Line a 9 x 5 inch / 23 x 13 cm loaf pan with parchment paper.',
          'Beat the eggs in a separate bowl and set aside.'
        ],
        stepImages: []
      },
      {
        number: '02',
        stepImageAlts: ['Cream cheese whisked smooth in a glass bowl', 'Sour cream and whipping cream added to the cream cheese in the bowl', 'Smooth, creamy cheesecake base whisked in a glass bowl'],
        title: 'BUILD THE CREAMY BASE',
        clock: '10:15 PM',
        paragraphs: [
          'In a large bowl, mix {{qty:Cream cheese}} cream cheese until completely smooth and free of lumps.',
          'Add the {{qty:Granulated sugar}} granulated sugar, {{qty:Sour cream}} sour cream, and {{qty:35% whipping cream}} whipping cream. Mix until evenly combined.'
        ],
        stepImages: ['images/recipes/silky-cheesecake/step-02-01.jpg', 'images/recipes/silky-cheesecake/step-02-02.jpg', 'images/recipes/silky-cheesecake/step-02-03.jpg']
      },
      {
        number: '03',
        stepImageAlts: ['Beaten egg being whisked into the creamy base', 'Cornstarch sifted over the cheesecake batter in the bowl', 'Silky batter with a few drops of vanilla extract being whisked in', 'Cheesecake batter poured into a parchment-lined loaf pan'],
        title: 'FINISH WITH A SILKY BATTER',
        clock: '10:20 PM',
        paragraphs: [
          'Gradually add {{qty:Eggs}} beaten eggs in two or three additions, mixing gently after each addition.',
          'Sift in the {{qty:Cornstarch}} cornstarch, then add the {{qty:Lemon juice}} lemon juice and {{qty:Vanilla extract}} vanilla extract. Mix until the batter is smooth and uniform.',
          'Pour the batter into the prepared loaf pan. Gently tap the pan against the counter to release large air bubbles.',
          'For an extra-silky texture, strain the batter through a fine-mesh sieve before pouring it into the pan.'
        ],
        stepNote: '**Midnight Shortcut:** Put all the batter ingredients into the food processor and blend until smooth. Avoid overmixing to prevent unnecessary air incorporation.',
        stepImages: ['images/recipes/silky-cheesecake/step-03-01.jpg', 'images/recipes/silky-cheesecake/step-03-02.jpg', 'images/recipes/silky-cheesecake/step-03-03.jpg', 'images/recipes/silky-cheesecake/step-03-04.jpg']
      },
      {
        number: '04',
        stepImageAlts: ['Loaf pan of cheesecake set in a larger tray for the water bath'],
        title: 'LET THE WATER BATH DO THE WORK',
        clock: '10:30 PM',
        paragraphs: [
          'Place the loaf pan inside a larger, deep oven-safe tray and set it on the middle rack of the oven. Carefully pour hot water into the tray until it comes about halfway up the sides of the loaf pan.',
          'Bake at 150°C / 300°F for 45–50 mins. It is done when the edges are set and the centre still jiggles slightly, like soft jelly, when you gently move the pan.',
          'While the cheesecake bakes, you can go take a shower. Let the oven do the work for a while.'
        ],
        stepImages: ['images/recipes/silky-cheesecake/step-04-01.jpg']
      },
      {
        number: '05',
        stepImageAlts: ['Baked cheesecake turned out onto parchment, golden on the surface', 'Cheesecake sliced on a slate board, showing a soft, creamy inside, with a knife beside it'],
        title: 'GIVE IT THE NIGHT',
        clock: '11:15 PM',
        paragraphs: [
          'Remove the pan from the water bath and let the cheesecake cool in the pan until it reaches room temperature.',
          'Refrigerate overnight for at least 8 hours to allow the texture to set completely.',
          'Once thoroughly chilled, lift the cheesecake out of the pan.'
        ],
        stepImages: ['images/recipes/silky-cheesecake/step-05-01.jpg', 'images/recipes/silky-cheesecake/step-05-02.jpg']
      }
    ],
    notes: [
      ['Not Quite New York, Not Quite Soufflé', 'This cheesecake sits somewhere between a dense New York-style cheesecake and a light Japanese soufflé cheesecake. It has a creamy, silky mouthfeel without feeling quite so heavy, while remaining rich enough to satisfy a cheesecake craving. The goal is a delicate texture that feels just right, even for a late-night slice.'],
      ['Why Bake It in a Water Bath?', 'A water bath helps moderate the heat around the pan, encouraging the cheesecake to bake more gently and evenly. This is especially useful when aiming for a soft, creamy texture rather than a dry or overly firm one.'],
      ['To Strain or Not to Strain?', 'Straining is optional, but I recommend it if you want the smoothest texture. A fine-mesh sieve catches small lumps of cream cheese and any undissolved bits that might otherwise affect the finished mouthfeel.'],
      ['The Gentle Jiggle', 'The cheesecake should still have a slight wobble in the centre when it comes out of the oven. It will continue to set as it cools and chills. Waiting until the centre is completely firm in the oven may result in a drier texture.']
    ],
    finePrint: {
      'BEST EATEN': 'Tomorrow. Let the cheesecake sit at room temperature for 5–10 mins before serving. This helps soften the texture and bring out its creamy, silky mouthfeel.',
      'MAKE AHEAD': 'Yes. Prepare the cheesecake the day before serving and refrigerate overnight to allow it to set completely.',
      'STORAGE': 'Cover and refrigerate for up to 4 days.',
      'FREEZER': 'Cheesecake can be frozen for longer storage. For the best texture, wrap individual slices tightly and place them in an airtight freezer-safe container. Use within 1 month for best quality. Thaw overnight in the refrigerator before serving. The texture may change slightly after freezing.',
      'REHEAT': 'Not applicable.'
    },
    tags:['Book', 'Baking', 'Desserts', 'American', 'Cheesecake', 'Baked Cheesecake', 'Creamy Cheesecake', 'Silky Cheesecake', 'Cream Cheese', 'Sour Cream', 'Water Bath', 'Make Ahead', 'Norwegian Wood', 'Haruki Murakami'],
    usualsCategory: ''
  },
  
  {
    slug: 'classic-pumpkin-pie',
    title: 'Classic Pumpkin Pie',
    description: 'Classic Canadian & American pumpkin pie with a silky pumpkin purée custard, custom cinnamon-clove-nutmeg-ginger spice blend, and flaky butter crust.',
    source: 'Family & Tradition',
    dish: 'Pumpkin Pie with Homemade Autumn Spice Blend & Butter Crust',
    cuisine: 'Canadian',
    cuisineSecondary: 'American',
    course: 'Baking',
    courseDisplay: 'Baking, Desserts',
    categories: ['Baking', 'Desserts'],
    dateAdded: '2026-10-11',
    timeStamp: '12:15 AM',
    heroImage: 'images/recipes/classic-pumpkin-pie/hero.jpg',
    heroImageAlt: 'Slice of pumpkin pie topped with whipped cream beside the whole pie, with candles and holiday decorations',
    recipeImage: 'images/recipes/classic-pumpkin-pie/recipe.jpg',
    recipeImageAlt: 'Overhead view of a whole pumpkin pie in a glass dish, surrounded by candles, berries and pinecones',
    usesUsual: 'building-block-pie-crust',
    showPan: true,
    showChill: true,
    hideRecipeTags: true,
    stepQuantityConversion: true,
    usCupFractions: true,
    fractionDenominator: 16,
    story: `Pumpkin pie is *the* Canadian Thanksgiving classic, and I had my very first bite on Thanksgiving Monday during my first year in Canada. Safe to say, I was completely hooked! The smooth, silky filling and that warm combination of cinnamon, cloves, and nutmeg were unlike anything I had ever tasted back home in Japan, where kabocha is much more familiar.

In Japan, when we talk about pumpkin, we’re usually thinking of kabocha, the dark green-skinned squash with deep orange flesh. So discovering this bright orange pumpkin and seeing it turned into a dessert was something entirely new to me. To be honest, if I were simply choosing one to eat as a vegetable, I’d probably still pick Japanese kabocha. It’s naturally sweet, rich, and wonderfully creamy. But when it comes to pumpkin pie, I have to admit that the orange pumpkin is the one for the job!

I think what makes it work so well is its relatively mild flavour. It has just enough pumpkin character without overpowering the spices, allowing cinnamon, cloves, and nutmeg to shine while still giving the filling its lovely colour and silky texture. It’s almost like a blank canvas for all those warm autumn spices.

After that first slice, I went a little crazy trying pumpkin pie everywhere I could get my hands on. Every bakery, every Thanksgiving gathering, every opportunity was another excuse to try one. I started paying closer attention to the filling, the texture, and especially the balance of spices. Some were heavily spiced, others were sweeter, and some had a firmer texture than I liked.

After countless pie tastings and plenty of experimenting in my own kitchen, I finally landed on my dream spice mix. It’s warm, fragrant, and just bold enough to complement the pumpkin without taking over.

My favourite part is the filling itself. I love it when it’s baked just right: smooth, silky, and almost custard-like. I prefer not to overbake it, because that delicate, creamy texture is exactly what makes a good pumpkin pie so irresistible to me.

And although pumpkin pie is often associated with autumn and Thanksgiving, I definitely don’t save mine for just one season. Canned pumpkin is a pantry staple in my kitchen, so I can make one whenever the craving strikes. Why wait until Thanksgiving when you can have pumpkin pie in the middle of spring, summer, or even on a random Tuesday night?

After all, some recipes are just too good to be seasonal.`,
    ingredientFile: [
      {
        name: 'PUMPKIN PURÉE',
        tag: 'THE VELVETY BASE',
        details: [
          ['FLAVOUR', 'Earthy, mellow, and mildly sweet; it gives the filling its signature pumpkin flavour and creamy body.'],
          ['BEST CHOICE', 'In Toronto/Canada, you’ll mostly find E.D. Smith “100% Pure Pumpkin” (make sure it says Pure, not Pumpkin Pie Mix, which already contains sweeteners and spices.!).'],
          ['SUBSTITUTE', 'The same amount of steamed and puréed Kabocha squash or sweet potatoes. Avoid butternut squash, as its higher water content can make the filling too loose.'],
          ['STORAGE', 'Freeze extra purée in airtight containers or Ziploc bags for up to 3 months.']
        ]
      },
      {
  name: 'PUMPKIN PIE SPICE',
tag: 'THE WARM AUTUMN MIDNIGHT BLEND',
details: [
  ['FLAVOUR', 'A warm, aromatic blend of cinnamon, ginger, nutmeg, and cloves. Cinnamon brings sweetness and warmth, ginger adds a little brightness, while nutmeg and cloves give the blend its deeper, earthy aroma.'],
  ['WHY HERE', 'This homemade spice blend gives the pumpkin filling its signature autumn flavour. I like this particular balance because cinnamon leads, while the other spices add depth without overpowering the pumpkin.'],
  ['BEST CHOICE', 'Freshly ground spices give the blend a more fragrant flavour, but good-quality pre-ground spices work perfectly well too. Be especially careful with cloves, as their strong, sharp flavour can easily overpower the other spices. A little goes a long way!'],
  ['SUBSTITUTE', 'Use store-bought pumpkin pie spice in place of the individual spices. Adjust the amount to taste, as commercial blends can vary.'],
  ['MIDNIGHT FIX', 'Make a little extra and keep it ready for your next pumpkin pie, pancakes, oatmeal, or a cozy autumn latte!']
  ]
},
      {
        name: 'BROWN SUGAR',
        tag: 'THE CARAMEL SWEETNESS',
        details: [
          ['FLAVOUR', 'Warm, caramel-like, molasses-rich.'],
          ['ROLE', 'Adds sweetness and moisture while balancing the earthy pumpkin and warm spices.'],
          ['BEST CHOICE', 'Light brown sugar gives a balanced flavour; dark brown sugar adds a deeper molasses note. Either can be used.'],
          ['SUBSTITUTE', 'The same amount of white sugar, although the flavour will be slightly lighter.'],
          ['STORAGE', 'Keep in an airtight container at room temperature to help prevent it from drying out and hardening.']
        ]
      }
    ],
    ingredients: [
      { group: 'PIE CRUST', usualSlug: 'building-block-pie-crust', usualLabel: 'Building Block Pie Crust' },
      { group: 'PUMPKIN FILLING' },
      { amount: 398, unit: 'ml', imperialAmount: 1.59, imperialUnit: 'cup', item: 'Pumpkin purée' },
      { amount: 70, unit: 'g', imperialAmount: 0.33, imperialUnit: 'cup', item: 'Brown sugar' },
      { amount: 114, unit: 'g', imperialAmount: 2, imperialUnit: 'large', item: 'Eggs' },
      { amount: 83.33, unit: 'ml', imperialAmount: 1/3, imperialUnit: 'cup', item: 'Whole milk' },
      { amount: 83.33, unit: 'ml', imperialAmount: 1/3, imperialUnit: 'cup', item: '35% whipping cream' },
      { amount: 2, unit: 'g', imperialAmount: 1, imperialUnit: 'tsp', item: 'Ground cinnamon' },
      { amount: 1, unit: 'g', imperialAmount: 0.5, imperialUnit: 'tsp', item: 'Ground ginger' },
      { amount: 0.5, unit: 'g', imperialAmount: 0.25, imperialUnit: 'tsp', item: 'Ground nutmeg' },
      { amount: 0.5, unit: 'g', imperialAmount: 0.125, imperialUnit: 'tsp', item: 'Ground cloves' },
      { amount: 1.5, unit: 'g', imperialAmount: 0.25, imperialUnit: 'tsp', item: 'Salt' }
    ],
    stats: { prep: '20 mins', cook: '50–55 mins', chill: '2 hrs', total: '3 hrs 10 mins+', serves: '6-8', pan: '9 inch / 23 cm pie dish', quiet: '⭐⭐⭐⭐☆' },
    steps: [
      {
        number: '01',
        stepImageAlts: ['Unbaked pie crust pricked with a fork in a glass pie dish', 'Partially blind-baked pie crust, pale golden and set'],
        title: 'MAKE THE CRUST',clock: '12:15 AM',
        paragraphs: [
          'Preheat your oven to 175°C / 350°F.','Start with one of our usual recipes — Building Block Pie Crust (OPTION B — PARTIAL BLIND-BAKE).', 'Line the chilled crust with parchment paper and fill with pie weights or dried beans. Bake at 175°C / 350°F for 10 minutes. Remove the parchment and weights, then bake for another 5 minutes, until the bottom looks dry.','(Alternatively, prick the base with a fork and bake for 15 minutes without weights.)', 'Let cool slightly before adding the filling.',
        ],
        stepNote: '**Midnight Shortcut:** Use a good-quality store-bought pie crust and skip the blind-baking step. Tonight is about the filling.',
        stepImages:['images/recipes/building-block-pie-crust/step-04-01.jpg','images/recipes/building-block-pie-crust/step-04-02.jpg']
      },
      {
        number: '02',
        stepImageAlts: ['Eggs, brown sugar, spices and milk in a glass bowl before mixing in the pumpkin', 'Pumpkin filling stirred smooth with a spatula in a glass bowl'],
        title: 'MAKE THE FILLING',
        clock: '12:35 AM',
        paragraphs: [
          'Mix {{qty:PUMPKIN FILLING::Pumpkin purée}} pumpkin purée, {{qty:PUMPKIN FILLING::Brown sugar}} brown sugar, {{qty:PUMPKIN FILLING::Eggs}} eggs, {{qty:PUMPKIN FILLING::Whole milk}} whole milk, {{qty:PUMPKIN FILLING::35% whipping cream}} whipping cream, {{qty:PUMPKIN FILLING::Ground cinnamon}} ground cinnamon, {{qty:PUMPKIN FILLING::Ground ginger}} ground ginger, {{qty:PUMPKIN FILLING::Ground nutmeg}} ground nutmeg, {{qty:PUMPKIN FILLING::Ground cloves}} ground cloves, and {{qty:PUMPKIN FILLING::Salt}} salt until smooth.'
        ],
        stepImages: ['images/recipes/classic-pumpkin-pie/step-02-01.jpg', 'images/recipes/classic-pumpkin-pie/step-02-02.jpg']
      },
      {
        number: '03',
        stepImageAlts: ['Pumpkin filling poured into an unbaked pie crust'],
        title: 'POUR & BAKE',
        clock: '12:50 AM',
        paragraphs: [
          'Pour the filling into the warm crust.',
          'Bake at 175°C / 350°F for 35–40 mins, until the edges are set but the centre still has a slight wobble.'
        ],
        stepImages: ['images/recipes/classic-pumpkin-pie/step-03-01.jpg']
      },
      {
        number: '04',
        stepImageAlts: ['Baked and chilled pumpkin pie with a smooth, set surface'],
        title: 'COOL & CHILL',
        clock: '1:30 AM',
        paragraphs: [
          'Cool completely, then refrigerate for at least 2 hours or overnight. Slice chilled and serve.'
        ],
        stepImages: ['images/recipes/classic-pumpkin-pie/step-04-01.jpg']
      }
    ],
    notes: [
      ['BUILD YOUR OWN PUMPKIN PIE SPICE', 'The balance of spices makes a big difference in pumpkin pie. I personally like cinnamon to be the main flavour, with ginger adding a little warmth and nutmeg bringing depth. Go easy on the cloves, though. They have a surprisingly strong, sharp flavour and can easily take over the whole filling. It’s always easier to add a little more than to fix an overpowering spice blend.'],
      ['THE PERFECT WOBBLE', 'Don’t wait until the centre looks completely firm before taking the pie out of the oven. The edges should be set, but the centre should still have a slight wobble. It will continue to set as it cools and chills. Overbaking can make the filling less smooth, so a little patience goes a long way.']
    ],
    finePrint: {
      'BEST EATEN': 'Tomorrow, after chilling thoroughly. The filling becomes smoother and more fully set after chilling.',
      'MAKE AHEAD': 'Yes. Ideal to bake the night before.',
      'STORAGE': 'Keep covered and refrigerated for up to 4 days.',
      'REHEAT': 'Best chilled or at room temperature. For a warm slice, heat at 160°C / 325°F for 5–10 mins.',
      'FREEZER': 'Freeze tightly wrapped individual slices for up to 1 month.'
    },
    tags: ['Family & Tradition', 'Baking', 'Desserts', 'Canadian', 'American', 'Thanksgiving', 'Fall', 'Pumpkin', 'Pumpkin Pie', 'Pie', 'Cinnamon', 'Pumpkin Pie Spice', 'Make Ahead'],
    mainIngredients:['Pumpkin Purée', 'Brown Sugar', 'Eggs', 'Whole Milk', 'Whipping Cream', 'Cinnamon'],
    usualsCategory: ''
  },
  
  {
  slug: 'khai-yat-sai',
  title: 'Khai Yat Sai (Thai Stuffed Omelette)',
  description: 'Thai stuffed omelette (Khai Yat Sai) filled with savoury ground pork, tomato, onion, fish sauce, and oyster sauce, then topped with peanuts.',
  source: 'Family & Tradition',
  dish: 'Khai Yat Sai/ไข่ยัดไส้',
  cuisine: 'Thai',
  course: 'Sides',
  courseDisplay: 'Sides',
  categories: ['Sides'],
  dateAdded: '2026-11-02', timeStamp:'12:04 AM',
  heroImage: 'images/recipes/khai-yat-sai/hero.jpg',
    heroImageAlt: 'Khai yat sai, a Thai omelette parcel filled with minced pork and cilantro, on a speckled plate with cucumber salad',
  recipeImage: 'images/recipes/khai-yat-sai/recipe.jpg',
    recipeImageAlt: 'Overhead view of khai yat sai, a folded omelette parcel of minced pork with cilantro, on a speckled plate with cucumber salad',

  usesUsual: '',
  showPan: false,
  showChill: false,
  hideRecipeTags: false,
  stepQuantityConversion: true,
  usCupFractions: true,
  fractionDenominator: 16,
  story: `Many food cultures have their own version of an egg-wrapped dish. Japan has omurice, China has dan jiao, and Italy has involtini di frittata. Thailand has Khai Yat Sai (ไข่ยัดไส้), a traditional Thai stuffed omelette filled with savoury ground pork and vegetables.

For this version, I cook ground pork with garlic, onion, and tomato, then season everything with fish sauce and oyster sauce. The savoury filling is wrapped in a thin, soft omelette and finished with fresh cilantro and crushed peanuts.

One thing I particularly love about this dish is how it looks. When I shared this recipe with a few people I know, it was probably the dish that caught their attention the most. I even got compliments like "artistic" and "delicious-looking"! I mean, we all know that we eat with our eyes first. If food looks good, it must taste good too, right?

Of course, that’s not always the case. Some of the most delicious home-cooked meals, including the kind of dishes grandma might make, aren’t necessarily the prettiest. Sometimes they’re just a whole lot of brown on a plate! But there’s something special about a dish that looks as lovely as it tastes.

And this one really delivers on both. When you cut into it, the thin omelette gives way to a fragrant, savoury filling of ground pork and vegetables. The fish sauce and oyster sauce bring a lovely depth of umami, while the tomato adds a little tanginess. Every bite is savoury, slightly sweet, juicy, and full of flavour.

It’s simple, satisfying, and a lovely reminder that a little creativity with everyday ingredients can turn something familiar into a dish that feels a little more special.
`,
  ingredientFile: [
    {
      name: 'FISH SAUCE',
      tag: 'THE SALTY, SAVOURY ESSENTIAL',
      details: [
        ['FLAVOUR', 'Salty, savoury and deeply umami, with a distinctive fermented aroma.'],
        ['WHY HERE', 'Adds depth and savouriness to the pork filling.'],
        ['SUBSTITUTE', 'The same amount of light soy sauce mixed with a pinch of sugar, or a 1:1 mix of light soy sauce and Worcestershire sauce. Since Worcestershire sauce contains anchovies, it adds a closer fermented depth than plain soy sauce.'],
        ['STORAGE', 'Keep tightly sealed in a cool, dark place.']
      ]
    },
    {
      name: 'OYSTER SAUCE',
      tag: 'RICHNESS IN A SPOONFUL',
      details: [
        ['FLAVOUR', 'Rich, savoury and slightly sweet, with a mellow umami flavour.'],
        ['WHY HERE', 'Adds body, colour and savoury depth to the filling.'],
        ['SUBSTITUTE', 'The same amount of a 2:1 mix of soy sauce and sugar (or dark soy sauce with a pinch of sugar). For a closer match to oyster sauce’s thick consistency, mix equal parts soy sauce and sweet Hoisin sauce.'],
        ['STORAGE', 'Refrigerate after opening.']
      ]
    }
  ],
ingredients: [
    {group: 'PORK FILLING'},
    {item: 'Ground pork (regular)',amount: 454,unit: 'g',imperialAmount: 1,imperialUnit: 'lb'},
    {amount:140,unit:'g',imperialAmount:1,imperialUnit:'medium',item:'Onion, finely diced'},
    {item: 'Tomato, finely diced',amount: 110,unit: 'g',imperialAmount: 1,imperialUnit: 'medium'},
    {item: 'Garlic, minced',amount: 10,unit: 'g',imperialAmount: 2,imperialUnit: 'cloves'},
    {item: 'Fish sauce',amount: 15,unit: 'ml',imperialAmount: 1, imperialUnit: 'tbsp'},
    {item: 'Oyster sauce',amount: 15,unit: 'ml',imperialAmount: 1, imperialUnit: 'tbsp'},
    {item: 'Granulated sugar',amount: 8,unit: 'g',imperialAmount: 2, imperialUnit: 'tsp'},
    {item: 'Neutral oil, for greasing the pan',},
    {item: 'Salt, to taste',unit: ''},
    {item: 'Black pepper, to taste',unit: ''},
    {group: 'OMELETTE'},
    {item: 'Eggs',amount:456,unit: 'g',imperialAmount: 8,imperialUnit: 'large'},
    {item: 'Water (optional)',amount: 15,unit: 'ml',imperialAmount: 1, imperialUnit: 'tbsp'},
    {item: 'Neutral oil, for greasing the pan',},
    {group: 'TO SERVE'},
    {item: 'Fresh cilantro, for garnish',},
    {item: 'Peanuts, crushed, for garnish',}
  ],
  stats: {
    prep:'15 mins',cook:'20 mins',total:'35 mins',serves:'4',pan:'8 inch / 20 cm frying pan',quiet:'⭐⭐⭐⭐⭐'
  },

  steps: [
    {
      number: 1,
        stepImageAlts: ['Chopped garlic, onion and diced tomato on a wooden cutting board', 'Chopped onion and garlic cooking in a frying pan', 'Ground pork added to the onion and garlic in the pan'],
      title: 'COOK THE FILLING',
      clock: '12:04 AM',
      stepImages: [
        'images/recipes/khai-yat-sai/step-01-01.jpg',
        'images/recipes/khai-yat-sai/step-01-02.jpg',
        'images/recipes/khai-yat-sai/step-01-03.jpg'
      ],
      paragraphs: [
        'Finely chop {{qty:PORK FILLING::Garlic}} garlic and {{qty:PORK FILLING::Onion}} onion. Dice {{qty:PORK FILLING::Tomato}} tomato into small pieces.',
        'Heat the oil in a frying pan over medium heat. Add the garlic and onion and cook for 2–3 mins, until softened and fragrant.',
        'Add {{qty:PORK FILLING::Ground pork (regular)}} ground pork and break it up with a spatula. Cook until no longer pink.'
      ]
    },
    {
      number: 2,
        stepImageAlts: ['Fish sauce and oyster sauce poured over the cooked ground pork', 'Diced tomato added on top of the seasoned pork in the pan', 'Pork and tomato filling cooked down until thick and dry'],
      title: 'SEASON & REDUCE',
      clock: '12:08 AM',
      stepImages: [
        'images/recipes/khai-yat-sai/step-02-01.jpg',
        'images/recipes/khai-yat-sai/step-02-02.jpg',
        'images/recipes/khai-yat-sai/step-02-03.jpg'
      ],
      paragraphs: [
        'Add {{qty:PORK FILLING::Fish Sauce}} fish sauce, {{qty:PORK FILLING::Oyster Sauce}} oyster sauce and {{qty:PORK FILLING::Granulated Sugar}} sugar. Stir well to coat the pork.',
        'Add the diced tomato and cook for another 3–5 mins, until softened and most of the liquid has evaporated.',
        'Taste and adjust with salt and black pepper if needed. Set aside to cool slightly.'
      ]
    },
    {
      number: 3,
        stepImageAlts: ['A thin, pale yellow omelette cooking in a nonstick frying pan'],
      title: 'MAKE THE OMELETTE',
      clock: '12:13 AM',
      stepImages: [
        'images/recipes/khai-yat-sai/step-03-01.jpg'
      ],
      paragraphs: [
        'This recipe makes {{divide:Omelette::Large Eggs/2}} individual omelettes. Cook them one at a time, using 2 eggs for each omelette in an 8 inch / 20 cm frying pan.',
        'Beat {{qty:Omelette::Eggs}} eggs in a bowl. Add {{qty:Omelette::Water (optional)}} water if you prefer a slightly softer texture.',
        'Lightly grease an 8 inch / 20 cm non-stick frying pan with oil. Heat over medium-low heat.',
        'Pour in the eggs and gently swirl the pan to create a thin, even layer.',
        'Cook until the bottom is set and the surface is just beginning to set but still soft. Turn off the heat. Avoid browning the egg.',
        'Repeat with the remaining eggs to make the omelettes in the same way.',
        '**Easy Pan Guide˚‧︵‿☆**',
'1 egg → 6 inch / 15–16 cm pan\n2 eggs → 8 inch / 20 cm pan\n3 eggs → 9 inch / 23 cm pan\n4 eggs → 9½ inch / 24 cm pan']
    },
    {
      number: 4,
        stepImageAlts: ['Pork filling spooned into the centre of the omelette with the bottom edge folded up', 'Omelette sides folded in over the filling, forming an envelope', 'Fully folded square omelette parcel in the pan, pressed with a wooden spatula'],
      title: 'FILL & FOLD',
      clock: '12:17 AM',
      stepImages: [
        'images/recipes/khai-yat-sai/step-04-01.jpg',
        'images/recipes/khai-yat-sai/step-04-02.jpg',
        'images/recipes/khai-yat-sai/step-04-03.jpg'
      ],
      paragraphs: [
        'Divide the pork filling into {{divide:Omelette::Large Eggs/2}} equal portions. Place one portion in the centre of each omelette, leaving approximately 2 inches / 5 cm of space around the edges.',
        'Fold the top and bottom edges towards the centre, then fold in the left and right sides to create a neat square parcel.'
      ]
    },
    {
      number: 5,
        stepImageAlts: ['A white serving plate placed upside down over the frying pan', 'Pan and plate flipped to turn the omelette parcel onto the plate', 'Folded omelette on a plate with an X cut across the top', 'Finished khai yat sai opened to reveal the pork filling, topped with cilantro'],
      title: 'FLIP & REVEAL',
      clock: '12:18 AM',
      stepImages: [
        'images/recipes/khai-yat-sai/step-05-01.jpg',
        'images/recipes/khai-yat-sai/step-05-02.jpg',
        'images/recipes/khai-yat-sai/step-05-03.jpg',
        'images/recipes/khai-yat-sai/step-05-04.jpg'
      ],
      paragraphs: [
        'Place a serving plate upside down over the frying pan. Carefully flip the pan and plate together to turn the omelette onto the plate.',
        'Using a sharp knife, cut an X in the centre of the omelette. Gently open the four flaps to reveal the filling.',
        'Finish with fresh cilantro and crushed peanuts, and serve warm.'
      ]
    }
  ],
 notes:[
      ['KEEP THE FILLING DRY','The tomato adds freshness and a little sweetness, but too much moisture can make the omelette soggy. Let the filling cook until most of the liquid has evaporated before assembling.'],
      ['MAKE IT YOUR OWN','Ground chicken or beef can replace the pork. You can also add finely diced vegetables or use crumbled tofu for a different filling. This is a clean-out-the-fridge dish!'],
      ['THE FOLD','The square parcel and the X-shaped cut are part of the presentation. You can open the omelette like flower petals, make a simple slit, or leave it folded for a neat finish.']
    ],
finePrint:{
      'BEST EATEN':'Tonight. Khai Yat Sai is best served freshly made while the omelette is soft and warm.',
      'MAKE AHEAD':'Yes, but make the omelette just before serving for the best texture if possible.',
      'STORAGE':'Refrigerate, covered, for up to 3 days.',
      'FREEZER':'The cooked pork filling can be frozen in an airtight container for up to 1 month. Thaw overnight in the refrigerator and reheat thoroughly before serving.',
      'REHEAT':'Reheat the filling in a pan or microwave until piping hot. Prepare a fresh omelette and assemble just before serving.'
    },
tags: ['Family & Tradition', 'Sides', 'Main Dishes', 'Thai', 'Khai Yat Sai', 'Stuffed Omelette', 'Omelette', 'Eggs', 'Ground Pork', 'Ground Meat', 'Tomato', 'Onion', 'Peanuts', 'Comfort Food'],
mainIngredients:['Eggs', 'Ground Pork', 'Tomato', 'Onion', 'Fish Sauce', 'Oyster Sauce', 'Peanuts'],
usualsCategory: ''
},
{
  slug:'cowboy-bbq-sauce', title:'Homemade Cowboy BBQ Sauce', seoTitle:'Cowboy BBQ Sauce', source:'The Usuals', cuisine:'American', course:'Sides', courseDisplay:'Sides', categories:['Sides'], dish:'Cowboy BBQ Sauce',dateAdded:'2026-11-04', timeStamp:'11:58 PM',
  isUsuals:true,usualsCategory:'SAUCES & DRESSINGS', foundInIntro:'Recipes that use this sauce...', hideRecipeTags:true,stepQuantityConversion:true,
  description:'Quick 5-minute homemade BBQ sauce made with ketchup, apple cider vinegar, brown sugar, molasses, smoked paprika, and cumin—great for grilling and meal prep.',
  usualIntro:`A go-to smoky, tangy, and sweet BBQ sauce we keep coming back to whenever we need a quick batch. Apple cider vinegar brings a bright tang, while brown sugar and molasses add a gentle sweetness. Smoked paprika and cumin give it a warm, smoky depth.

It works beautifully with grilled meats, burgers, sandwiches, fries, and just about anything that could use a little BBQ goodness.
Keep a jar in the fridge, and you’re always ready.`,
  heroImage:'images/recipes/cowboy-bbq-sauce/hero.jpg',
    heroImageAlt: 'Jar of dark homemade cowboy BBQ sauce on a linen napkin',
  ingredientFile: [
  { name: 'APPLE CIDER VINEGAR',
    tag: 'THE TANGY KICK',
    details: [['FLAVOUR', 'Bright, sharp, and fruity.'],
      ['WHY HERE', 'Cuts through the rich sweetness of ketchup and brown sugar, giving the BBQ sauce its signature tang.'],
      ['SUBSTITUTE', 'White wine vinegar or regular distilled white vinegar, though the flavour will be slightly less fruity.']]
  },
  { name: 'MOLASSES',
    tag: 'THE SMOKY DEPTH',
    details: [['FLAVOUR', 'Deep, dark, bittersweet, and rich.'],
      ['WHY HERE', 'Works alongside brown sugar to mimic authentic, slow-simmered BBQ depth and dark caramel notes.'],
      ['SUBSTITUTE', 'The same amount of dark corn syrup or brown sugar, though you will lose that distinct molasses richness.']]
  }
],
  ingredients:[
    {
      item:'Ketchup',amount:204,unit:'g',imperialAmount:0.75,imperialUnit:'cup'
    },
    {
      item:'Apple cider vinegar',amount: 62.5,unit:'ml',imperialAmount:0.25,imperialUnit:'cup'
    },
    {
      item:'Water',amount: 62.5,unit:'ml',imperialAmount:0.25,imperialUnit:'cup'
    },
    {
      item:'Brown sugar',amount:15,unit:'g',imperialAmount:1,imperialUnit:'tbsp'
    },
    {
      item:'Molasses',amount:10,unit:'ml',imperialAmount:2,imperialUnit:'tsp'
    },
    {
      item:'Worcestershire sauce',amount:15,unit:'ml',imperialAmount:1,imperialUnit:'tbsp'
    },
    {
      item:'Mustard powder',amount:2,unit:'g',imperialAmount:1,imperialUnit:'tsp'
    },
    {
      item:'Ground cumin',amount:2,unit:'g',imperialAmount:0.5,imperialUnit:'tsp'
    },
    {
      item:'Garlic powder',
      amount:1.5,unit:'g',imperialAmount:0.5,imperialUnit:'tsp'
    },
    {
      item:'Onion powder',
      amount:1.25,unit:'g',imperialAmount:0.5,imperialUnit:'tsp'
    },
    {
      item:'Smoked paprika',amount:1.1,unit:'g',imperialAmount:0.5,imperialUnit:'tsp'
    },
    {
      item:'Black pepper',amount:1.25,unit:'g',imperialAmount:0.5,imperialUnit:'tsp'
    },
    {
      item:'Salt',amount:3,unit:'g',imperialAmount:0.5,imperialUnit:'tsp'
    }
  ],

  stats:{prep:'5 mins',cook:'5 mins',total:'10 mins',serves:'About 1 cup',quiet:'⭐⭐⭐⭐☆'},

  steps:[
    {number:'01',
        stepImageAlts: ['Ketchup, molasses, spices and seasonings added to a small saucepan before stirring', 'BBQ sauce simmered until dark, glossy and slightly thickened in the saucepan', 'Finished cowboy BBQ sauce in a small glass bowl'],title:'EVERYTHING IN!',clock:'',paragraphs:[
        'Add {{qty:Ketchup}} ketchup, {{qty:Apple Cider Vinegar}} apple cider vinegar, {{qty:Water}} water, {{qty:Brown sugar}} brown sugar, {{qty:Molasses}} molasses, {{qty:Worcestershire sauce}} Worcestershire sauce, {{qty:Mustard powder}} mustard powder, {{qty:Ground cumin}} ground cumin, {{qty:Garlic powder}} garlic powder, {{qty:Onion powder}} onion powder, {{qty:Smoked paprika}} smoked paprika, {{qty:Black pepper}} black pepper, and {{qty:Salt}} salt to a small saucepan.',
        'Bring to a gentle simmer over low to medium-low heat.',
        'Simmer for 5–10 mins, stirring occasionally, until slightly thickened.',
        'Let cool before using.'
      ],
      stepImages:[
        'images/recipes/cowboy-bbq-sauce/step-01-01.jpg',
        'images/recipes/cowboy-bbq-sauce/step-01-02.jpg',
        'images/recipes/cowboy-bbq-sauce/step-01-03.jpg'
      ]
    }
  ],
  notes:[
    [
      'The Balance',
      'Apple cider vinegar brings the tang, while brown sugar and molasses round it out with a gentle sweetness.'
    ],
    [
      'The Simmer',
      'A gentle, slow simmer allows the spices to develop and the sauce to thicken without scorching.'
    ],
    [
      'The Texture',
      'The sauce thickens slightly as it cools. Avoid reducing it too aggressively.'
    ]
  ],

  finePrint:{
    'BEST EATEN': 'Freshly made or cooled.',
    'MAKE AHEAD': 'Yes. Ideal to make in advance for grilling or glazing.',
    'STORAGE': 'Store in an airtight jar in the refrigerator for up to 2 weeks.',
    'FREEZER': 'Can be frozen for up to 2 months.',
    'REHEAT': 'Warm gently on the stovetop or in the microwave.'
  },

  tags:['The Usuals', 'Sauces & Dressings', 'Sides', 'American', 'BBQ Sauce', 'Homemade BBQ Sauce', 'Smoky', 'Tangy-Sweet', 'Ketchup', 'Molasses', 'Apple Cider Vinegar', 'Make Ahead'],
  mainIngredients:['Ketchup', 'Apple Cider Vinegar', 'Brown Sugar', 'Molasses', 'Worcestershire Sauce', 'Smoked Paprika']
},
  {
    slug:'lumberjack-cake',
    title:'Lumberjack Cake',
    source:'Book',
    original: '<a href="https://www.franklincovey.com/courses/the-7-habits/" target="_blank" rel="noopener">The 7 Habits of Highly Effective People</a> (1989) by Stephen Richards Covey',
    cuisine:'Australian',
    cuisineSecondary:'New Zealand',
    course:'Baking',
    courseDisplay:'Baking, Desserts',
    categories:['Baking','Desserts'],
    dish:'Lumberjack Cake (Apple, Date & Caramelized Coconut Cake)',
    dateAdded:'2026-11-04',
    timeStamp:'10:20 PM',
    description:'Moist Australian & New Zealand lumberjack cake packed with apples and dates and crowned with a golden, caramelized coconut topping.',
    heroImage:'images/recipes/lumberjack-cake/hero.jpg',
    heroImageAlt: 'Piece of lumberjack cake with a toasted coconut topping and a fork, with an apple and a date beside it',
    recipeImage:'images/recipes/lumberjack-cake/recipe.jpg',
    recipeImageAlt: 'Four squares of lumberjack cake with a toasted coconut topping, with an apple and a date behind them',
    usCupFractions:true,
    stepQuantityConversion:true,
    showPan:true,
    story:`Have you ever heard of a cake called Lumberjack Cake? Made with apples, dates, and a rich coconut topping, it’s a wonderfully comforting cake.

Although the word *lumberjack* has its roots in the North American logging industry, Lumberjack Cake doesn’t seem to be particularly well known in Canada. It’s said to be more popular in Australia and New Zealand.

The word *lumberjack* also reminded me of a well-known book on personal development, *The 7 Habits of Highly Effective People* by Stephen R. Covey.
In the book, Covey shares a story that illustrates the idea of "sharpening the saw."

A lumberjack was working hard to cut down trees with a dull axe. A passerby noticed how hard he was struggling and suggested that he take a break to sharpen his axe. With a sharper blade, he could work more efficiently and get the job done faster.
But the lumberjack was so focused on finishing the job that he couldn’t see the value of stepping away, even briefly, to make his work easier.

Covey uses this story to illustrate the importance of taking care of our greatest asset: ourselves.
I think this lesson is especially relevant to our busy lives today. Technology has made so many things faster, easier, and more convenient. We can get more done than ever before, but does that necessarily mean we’re any less tired? Perhaps we’re simply finding more things to fill our time with.

Sometimes, the best way to get more done is to step away from the work and give yourself time to recharge. Taking care of ourselves isn’t time wasted; it may be what helps us live and work better in the long run.

And perhaps this is where a comforting cake comes in!

With its soft, buttery crumb, sweet apples and dates, and golden caramelized coconut topping, Lumberjack Cake is just the kind of treat to enjoy when you finally give yourself some time to slow down!`,
    ingredientFile: [
      {
        name: 'APPLES',
        tag: 'THE FRUIT FOUNDATION',
        details: [
          ['FLAVOUR', 'Sweet-tart and fruity, adding freshness and moisture to the cake.'],
          ['BEST CHOICE', 'Firm apples that hold their shape during baking, such as Honeycrisp, Gala, or Granny Smith.'],
          ['WHY HERE', 'Apples add moisture and a gentle fruity flavour, balancing the sweetness of the dates and rich coconut topping.'],
          ['PREPARATION & SIZE TIP', 'Peel, core, and cut into small, even 5–8 mm cubes. Avoid chopping them too finely; if the pieces are cut too small, they tend to melt down into the batter and you lose that pleasant apple texture in every bite.'],
          ['SUBSTITUTE', 'Pears can be used for a softer, milder flavour. Choose firm pears and cut them into similar-sized pieces.']
        ]
      },
      {
        name: 'PITTED DATES',
        tag: 'THE CHEWY SWEETNESS',
        details: [
          ['FLAVOUR', 'Naturally sweet, rich, and slightly caramel-like, with a soft, chewy texture.'],
          ['BEST CHOICE', 'Soft, moist, pitted dates such as Medjool or Deglet Noor.'],
          ['WHY HERE', 'Dates add natural sweetness and moisture to the cake, creating a rich, soft texture that pairs beautifully with apples.'],
          ['SUBSTITUTE', 'Chopped prunes or dried/semi-dried figs can be used, although the flavour will be slightly different.']
        ]
      },
      {
        name: 'UNSWEETENED SHREDDED COCONUT',
        tag: 'THE EDIBLE WOODEN CRISP',
        details: [
          ['FLAVOUR', 'Mildly sweet, nutty, and tropical, becoming toasted and aromatic when baked.'],
          ['BEST CHOICE', 'Fine, unsweetened dried shredded coconut. Avoid large coconut flakes, which may create a looser, less cohesive topping.'],
          ['WHY HERE', 'Coconut forms the golden, caramelized topping that gives Lumberjack Cake its signature texture and contrast.'],
          ['SUBSTITUTE', 'Sweetened shredded coconut can be used, but reduce the added brown sugar slightly. Desiccated coconut may also work, although its finer texture can absorb more liquid.']
        ]
      },
      {
        name: 'MILK (2% OR WHOLE)',
        tag: 'THE MOISTURE BUILDER',
        details: [
          ['FLAVOUR', 'Clean, mild, and milky.'],
          ['BEST CHOICE', 'Either 2% or whole milk works well. I tested both across multiple batches and did not notice any major performance differences in the crumb structure.'],
          ['WHY HERE', 'Provides the necessary liquid hydration to bloom the dry ingredients and hydrate the dates without adding unwanted heaviness.'],
          ['SUBSTITUTE', 'Plant-based milks like unsweetened oat milk or almond milk can work in a pinch, though dairy milk provides the most reliable traditional crumb.']
        ]
      }
    ],
    ingredients:[
       {group:'THE CAKE'},
      {amount:187.5,unit:'g',imperialAmount:1.5,imperialUnit:'cup',item:'All-purpose flour'},
      {amount:300,unit:'g',imperialAmount:2,imperialUnit:'cup',item:'Apples, peeled and cored'},
      {amount:150,unit:'g',imperialAmount:1,imperialUnit:'cup',item:'Pitted dates, chopped'},
      {amount:115,unit:'g',imperialAmount:0.5,imperialUnit:'cup',item:'Unsalted butter, softened'},
      {amount:100,unit:'g',imperialAmount:0.5,imperialUnit:'cup',item:'Granulated sugar'},
      {amount:57,unit:'g',imperialAmount:1,imperialUnit:'large',item:'Egg'},
      {amount: 187.5,unit:'ml',imperialAmount:0.75,imperialUnit:'cup',item:'Boiling water'},
      {amount:5,unit:'g',imperialAmount:1,imperialUnit:'tsp',item:'Baking soda'},
      {amount:3,unit:'g',imperialAmount:0.5,imperialUnit:'tsp',item:'Salt'},
      {amount:5,unit:'ml',imperialAmount:1,imperialUnit:'tsp',item:'Vanilla extract'},
      {group:'WOOD SHAVINGS TOPPING'},
      {amount:60,unit:'g',imperialAmount:0.25,imperialUnit:'cup',item:'Unsalted butter'},
      {amount:70,unit:'g',imperialAmount:0.33,imperialUnit:'cup',item:'Brown sugar'},
      {amount: 62.5,unit:'ml',imperialAmount:0.25,imperialUnit:'cup',item:'Milk (2% or whole)'},
      {amount:80,unit:'g',imperialAmount:1,imperialUnit:'cup',item:'Unsweetened shredded coconut'},
      {amount:1,unit:'pinch',imperialAmount:1,imperialUnit:'pinch',item:'Salt'}
    ],
    stats:{
      prep:'25 mins',
      cook:'55–75 mins',
      chill:'1 hr+',
      total:'2 hrs 20 mins+',
      serves:'8-16',
      pan:'8 inch / 20 cm square baking pan',
      quiet:'⭐⭐⭐⭐☆'
    },
    steps:[
      {
        number:'01',
        title:'GET STARTED',
        clock:'10:20 PM',
        paragraphs:[
          'Preheat your oven to 175°C / 350°F. Line an 8 inch / 20 cm square baking pan with parchment paper.',
          'Peel and core {{qty:Apples, Peeled and Cored}} apples, then cut them into small 5–8 mm cubes.',
          'Finely chop {{qty:Pitted Dates, Chopped}} pitted dates.'
        ]
      },
      {
        number:'02',
        stepImageAlts: ['Diced apples and chopped dates in a glass bowl before soaking', 'Apples and dates mixed together after soaking in hot water'],
        title:'SOAK THE LOGS',
        clock:'10:25 PM',
        paragraphs:[
          'Place the chopped dates and the diced apples in a heatproof bowl and sprinkle with {{qty:Baking Soda}} baking soda.',
          'Pour over {{qty:Boiling Water}} boiling water and let stand for about 10 mins.',
          'Allow the mixture to cool slightly until warm.'
        ],
        stepImages:['images/recipes/lumberjack-cake/step-02-01.jpg','images/recipes/lumberjack-cake/step-02-02.jpg']
      },
      {
        number:'03',
        stepImageAlts: ['Butter and sugar creamed together in a glass bowl with a whisk', 'Egg added to the creamed butter and sugar', 'Soaked apple and date mixture added to the batter in the bowl', 'Flour being folded into the apple and date batter with a spatula'],
        title:'BUILD THE CAMP',
        clock:'10:30 PM',
        paragraphs:[
          'In a large bowl, cream {{qty:THE CAKE::Unsalted butter}} softened butter and {{qty:Granulated sugar}} granulated sugar until light and fluffy.',
          'Add {{qty:Egg}} egg and {{qty:Vanilla Extract}} vanilla extract. Mix until combined.',
          'Stir in the warm date and apple mixture.',
          'Add {{qty:All-Purpose Flour}} flour and {{qty:THE CAKE::Salt}} salt. Fold gently until no dry flour remains.'
        ],
        stepImages:[
          'images/recipes/lumberjack-cake/step-03-01.jpg',
          'images/recipes/lumberjack-cake/step-03-02.jpg',
          'images/recipes/lumberjack-cake/step-03-03.jpg',
          'images/recipes/lumberjack-cake/step-03-04.jpg'
        ]
      },
      {
        number:'04',
        stepImageAlts: ['Thick batter spread in a parchment-lined square cake pan'],
        title:'SHARPEN THE SAW',
        clock:'10:40 PM',
        paragraphs:[
          'Pour the batter into the prepared cake pan and smooth the surface.',
          'Bake at 175°C / 350°F for approximately 35–45 mins, until the surface is set enough to support the topping.',
          'The cake should not necessarily be fully baked at this stage.'
        ],
        stepImages:['images/recipes/lumberjack-cake/step-04-01.jpg']
      },
      {
        number:'05',
        stepImageAlts: ['Butter, brown sugar, shredded coconut and milk in a small saucepan', 'Melted coconut topping mixture in the saucepan'],
        title:'GATHER THE WOOD SHAVINGS',
        clock:'10:45 PM',
        paragraphs:[
          'Combine {{qty:WOOD SHAVINGS TOPPING::Unsalted Butter}} butter, {{qty:WOOD SHAVINGS TOPPING::Brown Sugar}} brown sugar, {{qty:WOOD SHAVINGS TOPPING::Milk (2% or whole)}} milk, {{qty:WOOD SHAVINGS TOPPING::Unsweetened Shredded Coconut}} shredded coconut and {{qty:WOOD SHAVINGS TOPPING::Salt}} salt in a small saucepan or a microwave-safe bowl.',
          'Heat gently over low heat on the stovetop, or microwave in short 15–20 second intervals, stirring between each interval, until the butter melts and the sugar dissolves into a smooth syrup.',
          'Remove from the heat. Do not reduce the mixture too much.'
        ],
        stepImages:['images/recipes/lumberjack-cake/step-05-01.jpg','images/recipes/lumberjack-cake/step-05-02.jpg']
      },
      {
        number:'06',
        stepImageAlts: ['Partially baked cake, pale golden, in the pan before the topping goes on', 'Coconut topping spread evenly over the partially baked cake', 'Baked lumberjack cake with a deep golden, toasted coconut topping'],
        title:'CROWN THE FOREST FLOOR',
        clock:'11:15 PM',
        paragraphs:[
          'Carefully remove the partially baked cake from the oven.',
          'Spread the coconut mixture evenly over the surface.',
          'Gently press the topping with the back of a spoon to help it adhere to the cake.',
          'Return the cake to the oven and bake for another 20–30 mins, until the coconut topping is golden brown and caramelized and the cake is fully baked.',
          'Check the centre with a skewer. It should come out without wet batter.'
        ],
        stepImages:[
          'images/recipes/lumberjack-cake/step-06-01.jpg',
          'images/recipes/lumberjack-cake/step-06-02.jpg',
          'images/recipes/lumberjack-cake/step-06-03.jpg'
        ]
      },
      {
        number:'07',
        stepImageAlts: ['Cooled lumberjack cake cut into squares, still on its parchment'],
        title:'REST BY THE FIRE',
        clock:'11:35 PM',
        paragraphs:[
          'Remove the cake from the oven and allow it to cool in the pan.',
          'Once completely cooled, carefully remove it from the pan.',
          'Slice with a sharp knife and serve.'
        ],
         stepImages:[
          'images/recipes/lumberjack-cake/step-07-01.jpg'
        ]
      }
    ],
    notes:[
      [
        'Recreating the Flavour',
        'The cake should be moist and tender, with soft pieces of apple and dates throughout. It’s delicious both warm and chilled, with a soft, moist texture either way. If you want neat, clean slices, let the cake cool completely before cutting.'
      ],
      [
        'Topping',
        'In my first attempt, the coconut topping developed a golden crust, but the finely shredded coconut was too dry and fell apart when sliced. For the next version, I kept the generous amount of coconut and increased the brown sugar to create a richer, more cohesive caramel coating. Make sure every strand is evenly coated with the butter and brown sugar mixture before baking. A golden, caramelized surface gives the best flavour and texture.'
      ]
    ],
    finePrint:{
      'BEST EATEN':'Tonight or Tomorrow. Enjoy warm or chilled, or at room temperature with coffee or tea.',
      'MAKE AHEAD':'Yes. Bake a day ahead if desired. Allow the cake to cool completely before storing.',
      'STORAGE':'Store in an airtight container at room temperature for up to 2 days, or refrigerate for up to 5 days.',
      'FREEZER':'Freeze individual slices in an airtight container for up to 2 months. Thaw overnight in the refrigerator.',
      'REHEAT':'Warm individual slices in a 150°C / 300°F oven for 5–8 mins or microwave briefly until warmed through. Overheating can dry out the coconut topping.'
    },
    tags:['Book', 'Baking', 'Desserts', 'Australian', 'New Zealand', 'Cake', 'Apple Cake', 'Date Cake', 'Coconut Cake', 'Apples', 'Dates', 'Coconut', 'Brown Sugar', 'Afternoon Tea'],
    mainIngredients:['Apples', 'Pitted Dates', 'Unsweetened Shredded Coconut', 'Butter', 'Brown Sugar', 'Flour'],
    usualsCategory:''
  },
  {
    slug:'beef-chili',
    title:'Hearty Beef Chili',
    source:'Restaurant',
    original:'Wendy’s',
    originalUrl:'https://www.wendys.com/blog/wendys-chili-101',
    dish:'Chili with Cocoa & Coffee Depth',
    cuisine:'American',
    course:'Main Dishes',
    courseDisplay:'Main Dishes',
    categories:['Main Dishes'],
    dateAdded:'2026-11-17',
    timeStamp:'10:45 PM',
    description:'Comforting one-pot beef chili with kidney beans, tomatoes, corn, and a rich spice blend with cocoa, coffee, and chili powder—great for meal prep and leftovers.',
    heroImage:'images/recipes/beef-chili/hero.jpg',
    heroImageAlt: 'Beef chili with beans and corn in a red Dutch oven on a red gingham cloth',
    recipeImage:'images/recipes/beef-chili/recipe.jpg',
    recipeImageAlt: 'Bowl of beef chili topped with shredded cheese and cilantro on a red gingham cloth, with a red Dutch oven behind it',
    usCupFractions:true,
    stepQuantityConversion:true,
    story:`These days, food trends change so quickly that sometimes, it feels a little overwhelming—and honestly, a little easy to feel left behind.
That’s why it’s kind of nice when a dish just stays the same.

Take Wendy’s chili, for example. When Dave Thomas opened the first restaurant in Columbus, Ohio, in 1969, chili was already on the original menu. More than 50 years later, it’s still a fan favourite, pretty much just as it’s always been.

I love the idea of a comfort food that doesn’t need to chase every new trend to stay relevant. Maybe the best food doesn’t need to follow a trend. It just needs to be good enough to be passed down.
And maybe that’s one of the best things about chili: there is no one right way to eat it.

Have it with rice, bread, or crackers. Top it with cheddar, sour cream, green onions, or cilantro. And somehow, it can be even better the next day—turned into a baked potato, chili cheese toast, nachos, or chili cheese fries.

I’m not going to claim that my chili can beat Wendy’s. But it has its own kind of deliciousness.
I wanted a deeper, darker flavour, so I added a tiny amount of cocoa and coffee to the seasoning. Then I gave it a little more punch with extra chili powder, cayenne, and black pepper.
A familiar classic, made for a midnight kitchen...☆彡`,
    ingredientFile:[
  {
  name:'OUR OWN CHILI SEASONING',
  tag:'THIS IS EVERYTHING!',
  details:[
    ['Chili powder','The backbone of the chili — warmth, heat, and classic chili flavour.'],
    ['Ground cumin','Earthy, warm, and aromatic, giving the beef a deeper savoury character.'],
    ['Smoked paprika','Adds gentle smokiness and a roasted, almost grilled quality.'],
    ['Dried oregano','Herbal and slightly peppery, balancing the richness of the beef and tomatoes.'],
    ['Unsweetened cocoa powder','Adds subtle bitterness and depth. It should disappear into the background rather than make the chili taste like chocolate.'],
    ['Instant coffee powder','A tiny amount boosts the savoury depth of the beef and tomatoes without making the chili taste like coffee.'],
    ['Cayenne pepper','Clean, direct heat that gives the chili its extra punch.'],
    ['Freshly ground black pepper','Adds a sharper peppery bite and a lively finish.'],
    ['Salt','Enhances the overall flavour and balances the spices, beef, and tomatoes.']
  ]
}
    ],
    ingredients:[
      {group:'THE CHILI'},
      {amount:454,unit:'g',imperialAmount:1,imperialUnit:'lb',item:'Ground beef'},
      {amount:15,unit:'ml',imperialAmount:1,imperialUnit:'tbsp',item:'Neutral oil'},
      {amount:140,unit:'g',imperialAmount:1,imperialUnit:'medium',item:'Yellow onion, diced'},
      {amount:40,unit:'g',imperialAmount:1,imperialUnit:'stalk',item:'Celery, finely diced'},
      {amount:120,unit:'g',imperialAmount:1,imperialUnit:'medium',item:'Red bell pepper, diced'},
      {amount:15,unit:'g',imperialAmount:3,imperialUnit:'cloves',item:'Garlic, minced'},
      {amount:400,unit:'ml',imperialAmount:1,imperialUnit:'can (19 oz)',item:'Kidney beans, drained and rinsed'},
      {amount:796,unit:'ml',imperialAmount:1,imperialUnit:'can (28 fl oz)',item:'Crushed tomatoes'},
      {amount:32,unit:'g',imperialAmount:2,imperialUnit:'tbsp',item:'Tomato paste'},
      {amount:125,unit:'ml',imperialAmount:0.5,imperialUnit:'cup',item:'Beef broth'},
      {amount:180,unit:'g',imperialAmount:1,imperialUnit:'cup',item:'Corn, fresh or frozen'},
      {amount:10,unit:'ml',imperialAmount:2,imperialUnit:'tsp',item:'Worcestershire sauce'},
      {group:'OUR OWN CHILI SEASONING'},
      {amount:16,unit:'g',imperialAmount:2,imperialUnit:'tbsp',item:'Chili powder'},
      {amount:4,unit:'g',imperialAmount:2,imperialUnit:'tsp',item:'Ground cumin'},
      {amount:3,unit:'g',imperialAmount:1.5,imperialUnit:'tsp',item:'Smoked paprika'},
      {amount:2,unit:'g',imperialAmount:1,imperialUnit:'tsp',item:'Dried oregano'},
      {amount:1,unit:'g',imperialAmount:0.5,imperialUnit:'tsp',item:'Unsweetened cocoa powder'},
      {amount:1,unit:'g',imperialAmount:0.25,imperialUnit:'tsp',item:'Instant coffee powder'},
      {amount:1,unit:'g',imperialAmount:0.5,imperialUnit:'tsp',item:'Cayenne pepper'},
      {amount:1,unit:'g',imperialAmount:0.5,imperialUnit:'tsp',item:'Ground black pepper'},
      {amount:8,unit:'g',imperialAmount:1.25,imperialUnit:'tsp',item:'Salt'},
      {group:'TO FINISH'},
      {minAmount:5,
        maxAmount:10,
        compactRange:true,
        unit:'ml',
        imperialMinAmount:1,
        imperialMaxAmount:2,
        imperialMinUnit:'tsp',
        imperialMaxUnit:'tsp',
        item:'Fresh lime juice'},
      {group:'TO SERVE'},
      {unit:'',item:'Shredded cheddar cheese'},
      {unit:'',item:'Sour cream'},
      {unit:'',item:'Green onions, sliced'},
      {unit:'',item:'Fresh cilantro'},
      {unit:'',item:'Jalapeño'},
      {unit:'',item:'Tortilla chips, crackers, bread, or rice'}
    ],
    stats:{prep:'15 mins',cook:'50 mins',total:'1 hr 5 mins',serves:'5-6',quiet:'⭐⭐⭐⭐⭐'},
    steps:[
      {
        number:'01',
        stepImageAlts: ['Diced red bell pepper, corn, celery, onion and garlic on a wooden cutting board', 'Chili seasoning blend of mixed spices in a white bowl'],
        title:'PREP THE VEGETABLES',
        clock:'10:45 PM',
        paragraphs:[
          'Dice {{qty:THE CHILI::Yellow onion, diced}} yellow onion, {{qty:THE CHILI::Celery, finely diced}} celery, and {{qty:THE CHILI::Red bell pepper, diced}} red bell pepper.',
          'Mince {{qty:THE CHILI::Garlic, minced}} garlic and set aside.',
          'Drain and rinse {{qty:THE CHILI::Kidney beans, drained and rinsed}} kidney beans.',
          'Measure out the remaining ingredients and prepare the seasoning blend: {{qty:OUR OWN CHILI SEASONING::Chili powder}} chili powder, {{qty:OUR OWN CHILI SEASONING::Ground cumin}} ground cumin, {{qty:OUR OWN CHILI SEASONING::Smoked paprika}} smoked paprika, {{qty:OUR OWN CHILI SEASONING::Dried oregano}} dried oregano, {{qty:OUR OWN CHILI SEASONING::Unsweetened cocoa powder}} unsweetened cocoa powder, {{qty:OUR OWN CHILI SEASONING::Instant coffee powder}} instant coffee powder, {{qty:OUR OWN CHILI SEASONING::Cayenne pepper}} cayenne pepper, {{qty:OUR OWN CHILI SEASONING::Ground black pepper}} black pepper, and {{qty:OUR OWN CHILI SEASONING::Salt}} salt.'
        ],
        stepImages:['images/recipes/beef-chili/step-01-01.jpg','images/recipes/beef-chili/step-01-02.jpg']
      },
      {
        number:'02',
        stepImageAlts: ['Raw ground beef in a red Dutch oven', 'Browned ground beef with diced onion, celery and red pepper in the pot'],
        title:'BROWN THE BEEF',
        clock:'10:55 PM',
        paragraphs:[
          'Heat a large heavy-bottomed pot over medium-high heat.',
          'Add {{qty:THE CHILI::Neutral oil}} oil, then add {{qty:THE CHILI::Ground beef}} ground beef.',
          'Leave the beef mostly undisturbed for 2–3 mins so it can develop a deep brown crust. Break it apart with a wooden spoon and continue cooking for another 5–7 mins, until well browned and no longer pink.',
          'Add {{qty:THE CHILI::Yellow onion, diced}} onion, {{qty:THE CHILI::Celery, finely diced}} celery, and {{qty:THE CHILI::Red bell pepper, diced}} red bell pepper.',
          'Cook for 5–7 mins, stirring occasionally, until the vegetables begin to soften.',
          'Add {{qty:THE CHILI::Garlic, minced}} garlic and cook for about 30 seconds.'
        ],
        stepImages:['images/recipes/beef-chili/step-02-01.jpg','images/recipes/beef-chili/step-02-02.jpg']
      },
      {
        number:'03',
        stepImageAlts: ['Chili spices sprinkled over the browned beef and vegetables in the pot', 'Kidney beans stirred into a rich red tomato chili base'],
        title:'BUILD THE FLAVOUR',
        clock:'10:58 PM',
        paragraphs:[
          'Add the entire chili seasoning.',
          'Stir constantly for 30–60 seconds, allowing the spices to bloom in the fat.',
          'Add {{qty:THE CHILI::Tomato paste}} tomato paste and cook for another 1–2 mins, stirring frequently, until it darkens slightly.',
          'Pour in {{qty:THE CHILI::Crushed tomatoes}} crushed tomatoes, {{qty:THE CHILI::Beef broth}} beef broth, and {{qty:THE CHILI::Worcestershire sauce}} Worcestershire sauce.',
          'Scrape the bottom of the pot to release the browned bits.',
          'Add {{qty:THE CHILI::Kidney beans, drained and rinsed}} kidney beans.',
          'Stir well and bring everything to a gentle simmer.'
        ],
        stepImages:['images/recipes/beef-chili/step-03-01.jpg','images/recipes/beef-chili/step-03-02.jpg']
      },
      {
        number:'04',
        stepImageAlts: ['Corn added on top of the simmering chili in the Dutch oven', 'Finished beef chili with beans and corn in the red Dutch oven'],
        title:'SIMMER & MAKE IT YOURS',
        clock:'11:08 PM',
        paragraphs:[
          'Cover with a lid and simmer gently for 30 mins, stirring occasionally.',
          'Add {{qty:THE CHILI::Corn, fresh or frozen}} corn during the final 10–15 mins of cooking. Adding it later keeps some of its natural sweetness and texture.',
          'If the chili is still too loose, remove the lid and simmer for another 5–10 mins, until thick and spoonable.',
          'Taste and adjust if needed. Add more salt for seasoning, more cayenne for extra heat, more black pepper for a sharper finish, or more smoked paprika for extra smokiness.',
          'Turn off the heat and stir in {{qty:TO FINISH::Fresh lime juice}} fresh lime juice. The lime shouldn’t make the chili taste sour. It simply wakes up all the flavours.'
        ],
        stepImages:['images/recipes/beef-chili/step-04-01.jpg','images/recipes/beef-chili/step-04-02.jpg']
      },
      {
        number:'05',
        title:'FINISH & SERVE',
        clock:'11:45 PM',
        paragraphs:[
          'Ladle the chili into bowls.',
          'Top with shredded cheddar cheese, sour cream, green onions, fresh cilantro, and jalapeño, or any combination of your choice!',
          'Serve with tortilla chips, crackers, bread, or rice.'
        ]
      }
    ],
    notes:[
      [
        'Recreating the Flavour',
        'Wendy’s was the starting point, not a recipe to copy. I kept the comforting idea of ground beef, beans, tomatoes, peppers, and vegetables, then built my own seasoning around it. The goal wasn’t to make the chili more complicated. It was to make a familiar chili taste a little deeper, smokier, and more satisfying at midnight.'
      ],
      [
        'The Cocoa Trick',
        'It adds a subtle bitterness and depth to the tomato and beef. You shouldn’t be able to identify chocolate in the finished chili.'
      ],
      [
        'The Coffee Trick',
        'It works quietly in the background, adding another layer of savoury depth without making the chili taste like coffee.'
      ],
      [
        'Where the Punch Comes From',
        'The original seasoning was deliberately rich and rounded, but it needed a little more energy. So I increased the chili powder and added cayenne and black pepper. Cayenne brings direct heat. Black pepper gives the finish a sharper bite. The result is still comforting rather than aggressively spicy.'
      ],
      [
        'Why the Corn Goes in Late',
        'Corn adds sweetness and texture. Adding it during the last 10–15 mins keeps the kernels juicy and lets them remain distinct from the thick chili.'
      ],
      [
        'One-Pot Rule',
        'The beef never leaves the pot. Brown it properly, build the vegetables and spices around it, then let everything simmer together. Less washing up. More midnight eating.'
      ],
      [
        'The Next-Day Upgrade',
        'Don’t stop at a bowl of chili. Try the leftovers on a baked potato with cheddar and sour cream, chili cheese toast, nachos, or chili cheese fries. Or simply serve it over rice, with bread, or alongside crackers. That’s the beauty of chili.'
      ]
    ],
    finePrint:{
      'BEST EATEN':'Tonight, but arguably even better the next day.',
      'MAKE AHEAD':'Yes.',
      'STORAGE':'Store in an airtight container in the refrigerator for up to 3–4 days.',
      'FREEZER':'Freeze in an airtight container for up to 3 months. Thaw overnight in the refrigerator before reheating.',
      'REHEAT':'Stovetop over medium-low heat or microwave until hot throughout. Add a splash of water or beef broth if the chili has thickened too much.'
    },
    tags:['Wendy’s',
      'Beef Chili',
      'Comfort Food',
      'One-Pot',
      'Ground Beef','Ground Meat',
      'Kidney Beans',
      'Smoky',
      'Spicy',
      'Make Ahead',
      'Leftovers'
    ],
    mainIngredients:['Ground Beef', 'Kidney Beans', 'Crushed Tomatoes', 'Corn', 'Yellow Onion', 'Celery', 'Red Bell Pepper'],
    usualsCategory:''
  },
  {
    slug: 'syrniki-farmers-cheese-pancakes',
    title: 'Syrniki (Farmer\’s Cheese Pancakes)',
    seoTitle: 'Farmer’s Cheese Pancakes',
    source: 'Internet Find',
    dish: 'Syrniki / Syrnyky / Tvorozhniki',
    cuisine: 'Eastern European', cuisineSecondary:'Russian', cuisines: ['Ukraine'],
    course: 'Breakfast & Brunch',
    courseDisplay: 'Breakfast & Brunch, Snacks',
    categories: ['Breakfast & Brunch', 'Snacks'],
    dateAdded: '2026-11-21',
    timeStamp: '11:26 PM',
    description: 'Tender, creamy Eastern European syrniki pancakes made with pressed cottage cheese (twarog/tvorog), eggs, and minimal flour for sweet or savoury toppings.',
    heroImage: 'images/recipes/syrniki-farmers-cheese-pancakes/hero.jpg',
    heroImageAlt: 'Golden syrniki cheese pancakes with sour cream and fresh berries on a blue-and-white plate',
    recipeImage: 'images/recipes/syrniki-farmers-cheese-pancakes/recipe.jpg',
    recipeImageAlt: 'Golden syrniki cheese pancakes dusted with sugar, served with sour cream and fresh berries on a blue-and-white plate',
    usCupFractions: true,
    stepQuantityConversion: true,
    story: `Cottage cheese has been getting a lot of attention lately, especially among people looking for easy ways to add more protein to their meals. I’ve seen it everywhere online, from pancakes and cheesecakes to creamy pasta sauces and even ice cream. It’s one of those ingredients that seems to have endless possibilities.

While browsing through recipes, I came across Syrniki, traditional Eastern European farmer’s cheese pancakes. At first glance, they looked a little like regular pancakes, but something about their texture caught my attention. They were thicker, smaller, and had a lovely golden exterior with a soft, almost cheesecake-like centre. I immediately wanted to try making them.

One thing I didn’t expect was how easy it would be to find the traditional cheese here in Canada. The farmer’s cheese used for Syrniki, usually called twarog or tvorog, is actually available at regular grocery stores like No Frills, Loblaws, Walmart, and Metro, and Costco in Canada. Apparently, I had walked past it thousands of times without ever noticing it! It was one of those funny little discoveries that makes exploring recipes from other food cultures so enjoyable.

That’s something I really love about cooking dishes from around the world. Sometimes you don’t need to visit a specialty shop or order unusual ingredients online. You just need to know what to look for. An ingredient that has been sitting on a grocery store shelf all along can suddenly become the starting point for an entirely new favourite recipe.

Syrniki are traditionally associated with several Eastern European food cultures, including Ukrainian, Russian, and Belarusian cooking. They are commonly enjoyed for breakfast or as a sweet snack, often served with sour cream, jam, honey, or fresh fruit. Although they look like pancakes, their main ingredient is farmer’s cheese rather than flour. That’s what gives them their distinctive flavour and texture.

For my version, I wanted the cheese itself to be the star. I used pressed cottage cheese and kept the amount of flour relatively low. Some recipes use more flour to make the mixture firmer and easier to handle, but I prefer a softer, creamier centre with plenty of cheese flavour. The mixture is a little delicate to work with, but I think the result is worth it.

The trick is to let the batter rest in the refrigerator before shaping. This gives the flour time to absorb some of the moisture and makes the mixture easier to handle without adding too much extra flour. I also like to leave a little texture in the cheese rather than blending everything until completely smooth. It gives the finished pancakes a lovely homemade feel.

Once pan-fried in butter, the outside becomes beautifully golden while the inside stays soft and tender. They’re not quite like American pancakes, and they’re not exactly like cheesecake either. Somewhere in between, with their own little personality!

Another thing I love about Syrniki is how versatile they are. For a sweet breakfast, serve them with fresh berries, fruit preserves, honey, or a generous spoonful of sour cream. If you’re more in the mood for something savoury, try garlic and dill mayonnaise instead. The mild, slightly tangy cheese flavour works surprisingly well with both.

I originally found this recipe while looking for creative ways to use cottage cheese, but Syrniki turned out to be much more than just another internet food trend. They’re a lovely example of how a few simple ingredients can create something comforting and satisfying.

If you’ve never tried farmer’s cheese pancakes before, this is a great place to start. And if you already have a favourite way of eating Syrniki, I’d love to hear about your favourite toppings!`,
    ingredientFile: [
      {
        name: 'PRESSED COTTAGE CHEESE (TWAROG / TVOROG)',
        tag: 'THE FARMER’S CHEESE FOUNDATION',
        details: [
          ['FLAVOUR', 'Mild, clean, and gently tangy with a rich milky finish and dense, dry curds. It has a much more concentrated cheese flavour than regular cottage cheese because much of the excess whey has been removed.'],
          ['TEXTURE', 'Firm, dense, and crumbly rather than wet or creamy. When broken up with a fork, it should form small curds that hold together without releasing much liquid.'],
          ['BEST CHOICE', 'MC Dairy Pressed Cottage Cheese (Twarog), widely available at Canadian grocery stores such as No Frills, Loblaws, Walmart, and Metro.'],
          ['WHERE TO FIND', 'Check the refrigerated dairy section. Look for pressed cottage cheese, farmer’s cheese, twarog, or tvorog. These names can vary between grocery stores and manufacturers, so check the texture and moisture level rather than relying on the name alone.'],
          ['WHY HERE', 'Because it is pressed and low in excess moisture, it holds together with minimal flour—keeping the Syrniki creamy and tender inside rather than dense or bready.'],
          ['FAT CONTENT & TEXTURE', 'MC Dairy Twarog contains about 0.8% milk fat. Moisture content and protein structure affect shaping far more than fat percentage: higher-fat varieties create a richer mouthfeel, while any excess liquid will make the batter too soft to hold its shape.'],
          ['SUBSTITUTE', 'Regular cottage cheese can work, including 1% milk fat or fat-free varieties. Drain it thoroughly through a fine-mesh sieve or cheesecloth before using. It may produce a slightly softer and less uniform batter because of its higher moisture content. Ricotta cheese is possible substitute, but it is usually softer and creamier than traditional twarog. Drain it thoroughly before mixing. The finished pancakes may have a slightly different, more delicate texture and may need a little additional flour to hold their shape.']
        ]
      }
    ],
    ingredients: [
      { amount: 500, unit: 'g', imperialAmount: 2+1/4, imperialUnit: 'cup', item: 'Pressed cottage cheese (Twarog/Tvorog)' },
      { amount: 114, unit: 'g', imperialAmount: 2, imperialUnit: 'large', item: 'Eggs' },
      { amount: 62, unit: 'g', imperialAmount: 1/2, imperialUnit: 'cup', item: 'All-purpose flour' },
      { amount: 50, unit: 'g', imperialAmount: 4, imperialUnit: 'tbsp', item: 'Granulated sugar' },
      { amount: 2, unit: 'g', imperialAmount: 1/3, imperialUnit: 'tsp', item: 'Salt' },
      { amount: 2.5, unit: 'ml', imperialAmount: 1/2, imperialUnit: 'tsp', item: 'Vanilla extract' },
      { item: 'All-purpose flour, for shaping' },
      { item: 'Butter, for pan-frying' }
    ],
    stats: { prep: '10 mins', cook: '10 mins', chill: '20 mins', total: '40 mins', serves: '4-5', quiet: '⭐⭐⭐⭐⭐' },
    steps: [
      {
        number: '01',
        stepImageAlts: ['Crumbled farmer’s cheese in a glass bowl', 'Eggs, sugar and flour added on top of the cheese in the bowl', 'Syrniki batter mixed into a crumbly, slightly textured dough'],
        title: 'MIX THE BATTER',
        clock: '11:26 PM',
        paragraphs: [
          'Break up {{qty:Pressed cottage cheese (Twarog/Tvorog)}} cheese gently with a fork, leaving some small curds for texture. You do not need to make it completely smooth. Add {{qty:Eggs}} eggs, {{qty:Granulated sugar}} sugar, {{qty:Salt}} salt, and {{qty:Vanilla extract}} vanilla extract. Mix gently until everything is evenly combined. The mixture should look moist and slightly textured.',
          'Add {{qty:All-purpose flour}} flour and mix just until incorporated. Avoid overmixing.'
        ],
        stepNote: '★ The batter will be soft and slightly sticky. This is intentional! Resist the temptation to add lots of extra flour at this stage.',
        stepImages: [
          'images/recipes/syrniki-farmers-cheese-pancakes/step-01-01.jpg',
          'images/recipes/syrniki-farmers-cheese-pancakes/step-01-02.jpg',
          'images/recipes/syrniki-farmers-cheese-pancakes/step-01-03.jpg'
        ]
      },
      {
        number: '02',
        stepImageAlts: ['Floured rounds of syrniki dough resting on a wooden cutting board'],
        title: 'REST THE BATTER',
        clock: '11:36 PM',
        paragraphs: [
          'Cover and refrigerate the mixture for about 20 mins so the flour absorbs moisture and makes shaping easier.'
        ],
        stepNote: '**Midnight Shortcut:** If the batter still feels too soft to shape after chilling or if you’re in a rush to get to bed, mix in {{fixed:1 tbsp / 8 g}} of extra flour at a time. But try not to add more flour than necessary. Remember, the less flour you use, the more the farmer’s cheese can shine through in the finished pancakes.',
        stepImages: ['images/recipes/syrniki-farmers-cheese-pancakes/step-02-01.jpg']
      },
      {
        number: '03',
        stepImageAlts: ['Syrniki rounds frying in butter in a nonstick pan', 'Syrniki flipped to show golden-brown fried sides in the pan'],
        title: 'SHAPE & PAN-FRY',
        clock: '11:56 PM',
        paragraphs: [
          'Lightly flour your hands and work surface with flour, divide into about 8 portions, and shape into rounds roughly 6–7 cm wide and 1–2 cm thick.',
          'Melt a little butter in a non-stick skillet over medium-low heat and cook for about 3–4 mins per side until golden brown and cooked through.'
        ],
        stepImages: [
          'images/recipes/syrniki-farmers-cheese-pancakes/step-03-01.jpg',
          'images/recipes/syrniki-farmers-cheese-pancakes/step-03-02.jpg'
        ]
      },
      {
        number: '04',
        stepImageAlts: ['Golden syrniki on a blue-and-white plate with sour cream and fresh berries'],
        title: 'SERVE & ENJOY!',
        clock: '12:06 AM',
        paragraphs: [
        'Serve the Syrniki warm, preferably straight from the pan while the outside is still lightly crisp and the centre is soft and creamy.',
        'For a classic sweet serving, add a spoonful of sour cream, fresh berries, fruit jam, or honey. You can also dust them lightly with icing sugar or add a little lemon zest for a fresh finish.',
        'Feeling like something savoury instead? Try garlic and dill mayonnaise, or serve them with fresh herbs and a little extra sour cream. Their mild, tangy cheese flavour works surprisingly well with savoury toppings, too.',
        'There is no single right way to enjoy them. Mix and match your favourite toppings and make them your own!'
        ],
        stepImages: ['images/recipes/syrniki-farmers-cheese-pancakes/step-04-01.jpg']
      }
    ],
    notes: [
      ['Easy Shaping & Best Texture',
        'The moisture level of your cheese makes the biggest difference when shaping Syrniki. If you use regular cottage cheese or ricotta, drain it thoroughly before mixing. Chilling the batter for 20 minutes allows the flour to hydrate and makes the mixture easier to handle. Lightly flour your hands and work surface, but avoid adding too much flour directly to the batter. A soft mixture gives you a creamier finished centre.'],
      ['Why Use Less Flour?',
      'Unlike regular pancakes, Syrniki are meant to be cheese-forward. Flour is mainly there to bind the ingredients and help the pancakes hold their shape. Using too much flour can make them dense, bready, and less creamy. The pressed farmer’s cheese already provides much of the structure, so you only need enough flour to bring everything together.'],
      ['Do Not Overmix',
      'Mix the ingredients only until combined. You can leave small curds in the cheese rather than trying to achieve a perfectly smooth mixture. Overworking the batter is unnecessary and can make it harder to judge how much flour you really need.'],
        [
      'Sweet or Savoury?',
      'Syrniki are wonderfully versatile. Their gentle tanginess works with sweet ingredients such as berries, honey, jam, and sour cream, but they can also be enjoyed with garlic, dill, and mayonnaise. You can even reduce the sugar slightly if you prefer a more savoury serving.'
    ]   
    ],
    finePrint: {
      'BEST EATEN': 'Tonight. Warm, right after pan-frying.',
      'MAKE AHEAD': 'Yes. Chill the mixed batter for up to 24 hours before shaping and frying.',
      STORAGE: 'Store leftovers in an airtight container in the fridge for up to 3 days.',
      FREEZER: 'Freeze cooked and cooled Syrniki in a single layer, then transfer to a zip-top bag for up to 2 months.',
      REHEAT: 'Reheat in a skillet over low heat or in an air fryer until warmed through and lightly crisp.'
    },
    tags: ['Internet Find', 'Breakfast & Brunch', 'Snacks', 'Eastern European', 'Russian', 'Ukrainian', 'Belarusian', 'Syrniki', 'Twarog', 'Tvorog', 'Farmers Cheese', 'Cottage Cheese', 'Pancakes'],
    mainIngredients:['Pressed Cottage Cheese', 'Twarog', 'Tvorog', 'Eggs', 'All-Purpose Flour', 'Sugar', 'Vanilla'],
    usualsCategory: ''
  },
  {
    slug: 'sichuan-kung-pao-chicken',
    title: 'Sichuan Kung Pao Chicken',
    source: 'Movie & TV',sourceSecondary:'Memory',
    dish: 'Kung Pao Chicken / 宫保鸡丁 with Numbing Huajiao, Chili & Peanuts',
    cuisine: 'Chinese',
    course: 'Main Dishes',
    courseDisplay: 'Main Dishes',
    categories: ['Main Dishes'],
    dateAdded: '2026-11-23',
    timeStamp: '12:32 AM',
    description: 'Sichuan kung pao chicken with tender chicken thighs, Sichuan peppercorns (huajiao), red chilies, Chinese black vinegar, and peanuts. Ready in 25 mins.',
    heroImage: 'images/recipes/sichuan-kung-pao-chicken/hero.jpg',
    heroImageAlt: 'Kung Pao chicken with peanuts and dried red chilies on a white plate over a red placemat',
    recipeImage: 'images/recipes/sichuan-kung-pao-chicken/recipe.jpg',
    recipeImageAlt: 'Kung Pao chicken with peanuts and dried red chilies on a white plate over a red placemat, with chopsticks and origami',
    usCupFractions: true,
    stepQuantityConversion: true,
    story: `The word *huajiao* always reminds me of a detective show I watched with my grandpa when I was a kid.

I don’t remember the name of the show, but I remember spending nights with my grandpa in a little room separate from the rest of the family. It felt like our own little secret hideout. I wasn’t really there for the TV (to be honest, I wasn’t a fan of his choice of shows at all, haha). I just loved having that time with him, just the two of us.

But I still remember one episode. The killer used a crazy amount of Sichuan peppercorns to numb the victim’s tongue and hide the bitter taste of poison. The victim couldn’t taste the poison and ended up finishing the whole meal!

I honestly don’t remember what happened next, but that strange idea stuck with me. Who knew a spice could do something like that?

Now, years later, I actually love that numbing feeling. Sichuan peppercorns have a citrusy, slightly woody aroma. When you eat them, they leave a little tingling sensation on your tongue. It’s quite different from the heat you get from chili peppers. At first, it feels a little strange, but once you get used to it, it’s hard to stop!

That’s one of the reasons I love Kung Pao Chicken.

For this version, I’m using juicy chicken thighs, fresh red chilies, Sichuan peppercorns, and roasted peanuts. I coat the chicken lightly in cornstarch before cooking. It helps keep the chicken tender and gives the outside a nice texture, while helping the sauce stick to every piece. And honestly, I prefer this to deep-frying. I love fried food, but I really don’t love the mess afterwards!

The sauce is a mix of soy sauce, Shaoxing wine, Chinese black vinegar, a little sugar, and water. It’s savoury with a touch of sweetness and a nice tang from the vinegar. I personally love that little bit of sourness. It keeps the sauce from feeling too heavy, especially with the chicken and peanuts.

When you take a bite, you get a little bit of everything. The chicken is tender, the sauce is rich and savoury, and the fresh chilies bring a nice kick of heat. Then come the Sichuan peppercorns. Their citrusy aroma comes through, followed by that familiar tingling feeling on your tongue. It’s not just about making the dish spicy. It’s the combination of chili heat and that numbing sensation that makes every bite so interesting.

And don’t forget the peanuts! I love the little crunch they add. They’re slightly sweet and nutty, and go so well with the savoury sauce. Make sure to add them right at the end so they stay crunchy.

This dish has a little bit of everything I enjoy: a savoury sauce, a touch of sweetness, a nice sour kick, fresh chili heat, and that lovely Sichuan pepper tingle. It’s full of flavour without being complicated to make.

No deep-frying, no fancy techniques, and just one pan. Perfect for a late-night craving.

No poison this time. Just a dangerously good late-night dinner. I hope it won’t kill you!`,
    ingredientFile: [
      {
        name: 'SICHUAN PEPPERCORNS (HUAJIAO)',
        tag: 'THE NUMBING SPICE',
        details: [
          [
            'Flavour',
            'Citrusy, woody, slightly floral, with a distinctive tingling and numbing sensation known as má.'
          ],
          [
            'Best Choice',
            'Use whole Sichuan peppercorns. Lightly crush them before cooking to release their aromatic oils.'
          ],
          [
            'Why Here',
            'Sichuan peppercorns are essential to the characteristic málà flavour of Sichuan-style Kung Pao Chicken. They bring the distinctive numbing sensation that balances the chili heat.'
          ],
          [
            'Substitute',
            'There is no true substitute for the numbing effect (sorry!). Black pepper with a little citrus zest can provide some of the peppery and aromatic notes, but will not recreate the characteristic má sensation.'
          ],
          [
            'When to Add',
            'Add the peppercorns after searing the chicken, together with the garlic and ginger. Briefly frying them in the chicken-infused oil releases their fragrance without requiring a separate flavoured oil.'
          ]
        ]
      },
      {
        name: 'FRESH RED CHILIES',
        tag: 'THE FRESH HEAT',
        details: [
          ['Flavour', 'Fresh, bright chili heat with a slightly fruity aroma.'],
          ['Best Choice',
            'Use fresh red chilies, lightly crushed or sliced. Remove the seeds if you prefer a milder result.'
          ],
          ['Why Here',
            'Fresh red chilies provide the heat and aromatic contrast that complements the numbing sensation of Sichuan peppercorns.'
          ],
          ['Substitute',
            'Dried chili flakes can be used instead. Start with ½ teaspoon and adjust to taste, as the heat level varies between brands.'
          ],
          ['Midnight Fix', 'Remove the seeds for a milder result, or leave them in for extra heat. Briefly stir-fry the chilies with the aromatics to release their fragrance without burning them.'
          ]
        ]
      },
      {
        name: 'CHINESE BLACK VINEGAR',
        tag: 'THE SOUR BALANCER',
        details: [
          ['Flavour', 'Mellow, tangy, slightly malty, with a subtle sweetness.'],
          ['Best Choice', 'Chinkiang vinegar (镇江香醋), a popular variety of Chinese black vinegar.'],
          ['Why Here','Its rounded acidity cuts through the richness of the chicken and peanuts while balancing the soy sauce and sugar.'],
          ['Substitute','Unseasoned rice vinegar can work, although it has a cleaner and lighter acidity.'],
          ['Midnight Fix For the sour tooth','I personally enjoy a little extra tang. Start with 1 tablespoon and add up to another teaspoon if you prefer a sharper, more pronounced acidity. Taste as you go to keep the sauce balanced.']
        ]
      },
      {
        name: 'ROASTED PEANUTS',
        tag: 'THE CRUNCHY FINISH',
        details: [
          ['Flavour', 'Toasty, earthy, rich, and naturally sweet.'],
          ['Best Choice',
            'Use roasted peanuts, either salted or unsalted. Unsalted peanuts give you better control over the seasoning.'
          ],
          ['Why Here',
            'Peanuts are a traditional ingredient in Kung Pao Chicken, adding texture and a nutty contrast to the savoury sauce.'
          ],
          ['Substitute', 'Cashews can be used, but peanuts give the dish its more characteristic flavour.']
        ]
      }
    ],
    ingredients: [
      { group: 'THE CHICKEN' },
      { amount: 454, unit: 'g', imperialAmount: 1, imperialUnit: 'lb', item: 'Chicken thighs, cut into 2–3 cm pieces' },
      { amount: 5, unit: 'ml', imperialAmount: 1, imperialUnit: 'tsp', item: 'Soy sauce' },
      { amount: 10, unit: 'ml', imperialAmount: 2, imperialUnit: 'tsp', item: 'Shaoxing wine' },
      { amount: 2.5, unit: 'g', imperialAmount: 1, imperialUnit: 'tsp', item: 'Cornstarch' },
      { group: 'AROMATICS & SPICES' },
      { amount: 2, unit: 'g', imperialAmount: 1, imperialUnit: 'tsp', item: 'Sichuan peppercorns (huajiao), lightly crushed' },
      { amount: 5, unit: '', imperialAmount: 5, imperialUnit: '', item: 'Fresh red chilies, lightly crushed' },
      { amount: 10, unit: 'g', imperialAmount: 2, imperialUnit: 'clove', item: 'Garlic, minced' },
      { amount: 15, unit: 'g', imperialAmount: 1, imperialUnit: 'tbsp', item: 'Fresh ginger, minced' },
      { amount: 15, unit: 'g', imperialAmount: 1, imperialUnit: 'stalk', item: 'Scallion, cut into 1–2 cm pieces' },
      { amount: 60, unit: 'g', imperialAmount: 1/2, imperialUnit: 'cup', item: 'Roasted peanuts, chopped' },
      { item: 'Neutral oil, for pan-frying' },
      { group: 'KUNG PAO SAUCE' },
      { amount: 15, unit: 'ml', imperialAmount: 1, imperialUnit: 'tbsp', item: 'Soy sauce' },
      { amount: 15, unit: 'ml', imperialAmount: 1, imperialUnit: 'tbsp', item: 'Shaoxing wine' },
      { amount: 15, unit:'ml',imperialMinAmount:1, imperialMinUnit:'tbsp', item: 'Chinese black vinegar' },
      { amount: 4, unit: 'g', imperialAmount: 1, imperialUnit: 'tsp', item: 'Granulated sugar' },
      { amount: 5, unit: 'g', imperialAmount: 2, imperialUnit: 'tsp', item: 'Cornstarch' },
      { amount: 30, unit: 'ml', imperialAmount: 2, imperialUnit: 'tbsp', item: 'Water' }
    ],
    stats: { prep: '15 mins', cook: '10 mins', total: '25 mins', serves: '2-3', quiet: '⭐⭐⭐⭐⭐' },
    steps: [
      {
        number: '01',
        stepImageAlts: ['Diced chicken with soy sauce and Shaoxing wine in a glass bowl, just added', 'Chicken pieces marinated and lightly coated in a glass bowl', 'Dark Kung Pao sauce in a glass bowl'],
        title: 'MARINATE & PREP',
        clock: '12:32 AM',
        paragraphs: [
          'Place {{qty:THE CHICKEN::Chicken thighs, cut into 2–3 cm pieces}} diced chicken in a bowl. Add {{qty:THE CHICKEN::Soy sauce}} soy sauce, {{qty:THE CHICKEN::Shaoxing wine}} Shaoxing wine, and {{qty:THE CHICKEN::Cornstarch}} cornstarch. Mix well until every piece is lightly coated. Let it marinate for 10 mins.',
          'Meanwhile, lightly crush {{qty:AROMATICS & SPICES::Sichuan peppercorns (Huajiao), lightly crushed}} Sichuan peppercorns and {{qty:AROMATICS & SPICES::Fresh red chilies, lightly crushed}} fresh red chilies. Remove the chili seeds if you prefer less heat.',
          'Mince {{qty:AROMATICS & SPICES::Garlic, minced}} garlic and {{qty:AROMATICS & SPICES::Fresh ginger, minced}} ginger, and cut {{qty:AROMATICS & SPICES::Scallion, cut into 1–2 cm pieces}} scallion into 1–2 cm pieces.',
          'In a separate bowl, whisk together the {{qty:KUNG PAO SAUCE::Soy sauce}} soy sauce, {{qty:KUNG PAO SAUCE::Shaoxing wine}} Shaoxing wine, {{qty:KUNG PAO SAUCE::Chinese black vinegar}} Chinese black vinegar, {{qty:KUNG PAO SAUCE::Granulated sugar}} sugar, {{qty:KUNG PAO SAUCE::Water}} water, and {{qty:KUNG PAO SAUCE::Cornstarch}} cornstarch until smooth.',
          'Set the sauce aside.'
        ]
      },
      {
        number: '02',
        stepImageAlts: ['Marinated chicken pieces laid in a single layer in a nonstick skillet', 'Chicken seared golden on the edges in the skillet', 'Dried red chilies, Sichuan peppercorns, garlic and ginger blooming in oil in an empty skillet'],
        title: 'SEAR THE CHICKEN & BLOOM THE SPICES',
        clock: '12:47 AM',
        paragraphs: [
          'Heat oil in a wok or large skillet over medium-high heat.',
          'Add the marinated chicken in a single layer. Sear for 3–4 mins, turning occasionally, until golden brown on the outside. Transfer to a plate.',
          'Reduce the heat to medium-low. Add {{qty:AROMATICS & SPICES::Sichuan peppercorns (Huajiao), lightly crushed}} crushed Sichuan peppercorns, {{qty:AROMATICS & SPICES::Garlic, minced}} garlic, and {{qty:AROMATICS & SPICES::Fresh ginger, minced}} ginger to the remaining oil.',
          'Stir-fry for 20–30 seconds until fragrant.',
          'Add the fresh red chilies and cook for another 15–20 seconds, allowing their aroma to infuse the oil without burning.'
        ]
      },
      {
        number: '03',
        stepImageAlts: ['Seared chicken returned to the skillet with Kung Pao sauce bubbling around it', 'Kung Pao chicken glazed in sauce with peanuts and chopped scallion greens in the skillet'],
        title: 'TOSS & FINISH',
        clock: '12:57 AM',
        paragraphs: [
          'Return the chicken to the skillet and increase the heat to medium-high.',
          'Give the Kung Pao sauce a quick stir to redistribute the cornstarch, then pour it into the pan.',
          'Toss everything together for 1–2 mins, until the sauce thickens and coats the chicken in a glossy layer.',
          'Add {{qty:AROMATICS & SPICES::Roasted peanuts}} roasted peanuts and {{qty:AROMATICS & SPICES::Scallion}}scallion. Toss for another 10–20 seconds, then remove from the heat immediately.'
        ]
      }
    ],
    notes: [
      [
        'The Huajiao Moment',
        'Sichuan peppercorns don’t need to be toasted separately. Adding them after searing the chicken, together with garlic and ginger, lets their citrusy, numbing aroma bloom in the chicken-infused oil.'
      ],
      [
        'Fresh Chili, Gentle Heat',
        'Fresh red chilies bring a brighter, fresher aroma than dried chili flakes. Remove the seeds and inner membranes for a milder result, or leave them in for more heat. The Sichuan peppercorns provide the distinctive numbing sensation that makes this dish special.'
      ],
      [
        'Crispy Peanuts, Not Soggy Ones',
        'Add roasted peanuts right at the end. This keeps their crunch intact and gives the dish a better contrast of textures.'
      ],
      [
        'The One-Pan Midnight Rule',
        'No deep-frying, no separate flavoured oil, and no unnecessary extra pans. Sear the chicken, bloom the spices, and finish everything in the same skillet!'
      ]
    ],
    finePrint: {
      'BEST EATEN': 'Immediately after cooking, while the peanuts are crunchy and the Sichuan peppercorn aroma is at its freshest.',
      'MAKE AHEAD': 'Yes. Marinate the chicken and prepare the sauce up to a day ahead. Store them separately in the refrigerator. Cook just before serving, and add the peanuts at the very end to preserve their crunch.',
      STORAGE: 'Refrigerate leftovers in an airtight container for up to 2 days.',
      FREEZER: 'Freezing is possible, although the peanuts will lose their crunch and the sauce may change texture.',
      REHEAT: 'Reheat in a skillet over medium heat with a small splash of water to loosen the sauce. Add a few fresh roasted peanuts after reheating.'
    },
    tags: ['Movie & TV', 'Memory', 'Main Dishes', 'Chinese', 'Sichuan', 'Kung Pao Chicken', 'Sichuan Peppercorns', 'Huajiao', 'Chicken', 'Chicken Thighs', 'Peanuts', 'One-Pan', 'Spicy'],
    mainIngredients:['Chicken Thighs', 'Sichuan Peppercorns (Huajiao)', 'Fresh Red Chilies', 'Roasted Peanuts', 'Chinese Black Vinegar', 'Soy Sauce'],
    usualsCategory: ''
  },
  {
    slug: 'tembleque',
    title: 'Tembleque (Puerto Rican Coconut Pudding)',
    seoTitle: 'Puerto Rican Coconut Pudding',
    source: 'Family & Tradition',
    dish: 'Tembleque',
    cuisine: 'Puerto Rico',
    course: 'Desserts',
    courseDisplay: 'Desserts',
    categories: ['Desserts'],
    dateAdded: '2026-11-26',
    timeStamp: '10:09 PM',
    description: 'Easy make-ahead Puerto Rican coconut pudding (tembleque) that is naturally vegan, dairy-free, and gluten-free with a silky wobble and cinnamon finish.',
    heroImage: 'images/recipes/tembleque/hero.jpg',
    heroImageAlt: 'Unmoulded coconut tembleque pudding dusted with cinnamon and shredded coconut on a blue striped plate',
    recipeImage: 'images/recipes/tembleque/recipe.jpg',
    recipeImageAlt: 'Two servings of coconut tembleque in blue bowls, one with a spoonful taken out, topped with cinnamon and coconut',
    usCupFractions: true,
    stepQuantityConversion: true,
    story: `It’s the holiday season!

Tembleque is one of Puerto Rico’s beloved traditional holiday desserts, especially enjoyed during Christmas and New Year’s celebrations. Puerto Rico is a vibrant island in the northeastern Caribbean, part of the Greater Antilles.
The name "tembleque" comes from the Spanish verb "temblar," meaning "to tremble" or "to shake." Once chilled and unmoulded, this coconut pudding gently wobbles when you move the plate. That’s exactly what makes it so special!
Interestingly, tembleque has a long history as a holiday treat. It was already mentioned in an 18th-century account of Puerto Rican Christmas celebrations, where it appeared among the foods served during festive visits between families.

When developing my version, one of the things I had to figure out was the amount of cornstarch. My first attempt used 5 tablespoons, which gave the pudding a fairly firm, chewy texture. I actually enjoyed it that way, but it wasn’t quite what I had in mind. I wanted something a little softer, with a texture that would gently melt away in your mouth while still holding its shape when unmoulded.
So, I reduced the cornstarch to 4 tablespoons. And I’m happy with the result! The pudding is still firm enough to come out of its mould, but the texture is softer and silkier, letting the rich coconut flavour really shine. It’s a small adjustment, but it makes a noticeable difference.

This dessert is so simple to make. Just mix the ingredients, cook until thickened, pour into moulds, and let the refrigerator do the rest! Its creamy coconut flavour and delicate, jiggly texture make it a wonderful addition to any holiday table.

If you’re planning a Christmas party but don’t have much time to prepare an elaborate dessert, this easy make-ahead recipe is perfect. You can make it the day before and simply unmould and garnish it when you’re ready to serve!`,
    ingredientFile: [
      {
        name: 'COCONUT MILK',
        tag: 'THE CREAMY BASE',
        details: [
          ['Flavour', 'Rich, creamy, and naturally sweet with a distinctive coconut aroma.'],
          ['Best Choice',
            'Use full-fat canned coconut milk for the richest flavour and creamiest texture. Shake the can well before measuring.'
          ],
          ['Why Here',
            'Coconut milk is the star of the dish, giving tembleque its signature tropical richness and velvety base.'
          ],
          ['Substitute', 'Light coconut milk can be used, but the pudding will be less rich and creamy.']
        ]
      },
      {
        name: 'CORNSTARCH',
        tag: 'THE SECRET TO THE JIGGLE',
        details: [
          ['Best Choice', 'Regular cornstarch is ideal for a smooth, delicate pudding.'],
          ['Why Here', 'Thickens the coconut milk and helps the pudding hold its shape when unmoulded.'],
          ['Substitute',
            'Tapioca starch can be used in the same amount by weight. It creates a glossier, slightly more elastic and chewy texture.'
          ]
        ]
      },
      {
        name: 'CINNAMON STICK',
        tag: 'THE HOLIDAY SPICE',
        details: [
          ['Flavour', 'Warm, woody, and gently sweet.'],
          ['Best Choice', 'Use one whole cinnamon stick to slowly infuse the coconut milk.'],
          ['Why Here',
            'Adds a subtle cinnamon aroma that complements the coconut and gives the pudding a festive touch.'
          ],
          ['Substitute',
            'A small pinch of ground cinnamon can be used, although it may leave visible specks in the pudding.'
          ]
        ]
      },
      {
        name: 'GROUND CINNAMON',
        tag: 'THE TRADITIONAL FINISH',
        details: [
          ['Flavour', 'Warm, sweet, and slightly spicy.'],
          ['Best Choice', 'Finely ground cinnamon for an even dusting.'],
          ['Why Here',
            'A classic finishing touch that adds aroma and contrast to the white coconut pudding.'
          ],
          ['Substitute', 'Freshly grated cinnamon can also be used.']
        ]
      }
    ],
    ingredients: [
      { amount: 500, unit: 'ml', imperialAmount: 2, imperialUnit: 'cup', item: 'Coconut milk, full-fat' },
      { amount: 65, unit: 'g', imperialAmount: 0.325, imperialUnit: 'cup', item: 'Granulated sugar' },
      { amount: 32, unit: 'g', imperialAmount: 4, imperialUnit: 'tbsp', item: 'Cornstarch' },
      { amount: 1, unit: 'pinch', imperialAmount: 1, imperialUnit: 'pinch', item: 'Salt' },
      { amount: 1, unit: '', imperialAmount: 1, imperialUnit: '', item: 'Cinnamon stick' },
      { amount: 5, unit: 'ml', imperialAmount: 1, imperialUnit: 'tsp', item: 'Vanilla extract' },
      { group: 'TOPPING (OPTIONAL)' },
      { item: 'Ground cinnamon' },
      { item: 'Shredded coconut, unsweetened' }
    ],
    stats: { prep: '5 mins', cook: '10 mins', chill: '4 hrs+', total: '4 hrs 15 mins+', serves: '6', pan: '6-cup muffin mould', quiet: '⭐⭐⭐⭐⭐' },
    steps: [
      {
        number: '01',
        stepImageAlts: ['Cornstarch dissolved in a small amount of coconut milk in a saucepan', 'Coconut milk whisked smooth with the cornstarch in the saucepan', 'Sugar added to the coconut milk mixture in the saucepan', 'A cinnamon stick resting in the coconut milk mixture in the saucepan'],
        title: 'MAKE THE MIXTURE',
        clock: '10:09 PM',
        paragraphs: [
          'In a small bowl, set aside about {{fixed:1/3 cup / 80 ml}} out of {{qty:Coconut milk, full-fat}} coconut milk. Add {{qty:Cornstarch}} cornstarch and whisk until completely smooth with no lumps.',
          'Add {{qty:Granulated sugar}} sugar and {{qty:Salt}} salt to the cornstarch mixture and stir to combine. Transfer to a medium saucepan, then pour in the remaining coconut milk and add {{qty:Cinnamon stick}} cinnamon stick.'
        ],
        stepImages: [
          'images/recipes/tembleque/step-01-01.jpg',
          'images/recipes/tembleque/step-01-02.jpg',
          'images/recipes/tembleque/step-01-03.jpg',
          'images/recipes/tembleque/step-01-04.jpg'
        ]
      },
      {
        number: '02',
        stepImageAlts: ['Coconut mixture heating and being stirred with a wooden spoon, starting to thicken', 'Thick, smooth coconut pudding mixture in the saucepan'],
        title: ' COOK UNTIL THICKENED',
        clock: '10:14 PM',
        paragraphs: [
          'Place the saucepan over medium heat and cook, stirring constantly with a whisk. Continue stirring until the mixture becomes thick and smooth. Once thickened, cook for another minute to make sure the cornstarch is fully cooked.'
        ],
        stepImages: ['images/recipes/tembleque/step-02-01.jpg', 'images/recipes/tembleque/step-02-02.jpg']
      },
      {
        number: '03',
        stepImageAlts: ['Warm tembleque mixture divided among six muffin tin cups', 'Muffin tin of tembleque covered with plastic wrap to chill'],
        title: 'ADD THE VANILLA & FILL THE MOLD',
        clock: '10:19 PM',
        paragraphs: [
          'Remove the cinnamon stick and stir in {{qty:Vanilla extract}} vanilla extract.',
          'Quickly divide the warm mixture among the muffin moulds, as it sets quickly. Cover with plastic wrap and gently smooth the tops.'
        ],
        stepImages: ['images/recipes/tembleque/step-03-01.jpg', 'images/recipes/tembleque/step-03-02.jpg']
      },
      {
        number: '04',
        title: 'CHILL UNTIL SET',
        clock: '10:23 PM',
        paragraphs: [
          'Let the pudding cool to room temperature, then refrigerate for at least 4 hours, preferably overnight, until completely set.'
        ]
      },
      {
        number: '05',
        stepImageAlts: ['Unmoulded tembleque on a blue striped plate, dusted with cinnamon and shredded coconut'],
        title: 'GARNISH & SERVE',
        clock: 'NEXT DAY',
        paragraphs: ['Unmould and dust with ground cinnamon and sprinkle with shredded coconut before serving.'],
        stepNote: '**Midnight Tips:** **For a metal muffin pan**, gently run a thin knife around the edges of each pudding. Briefly dip the bottom of the pan in warm water for a few seconds to help release them. **For a silicone mould,** gently push up from the bottom to release each pudding. Turn out onto individual serving plates.',
        stepImages: ['images/recipes/tembleque/step-05-01.jpg']
      }
    ],
    notes: [
      [
        'Quick filling',
        'The mixture starts to set surprisingly quickly, so pour it into the moulds as soon as you take it off the heat. This is the secret to getting a smooth surface. You can also cover it with plastic wrap and gently smooth the tops through the wrap.\n\n(But honestly, since the bottom becomes the top when you unmould it, a little messiness is no big deal. No one will see it anyway...!)'
      ],
      [
        'Cinnamon & Cinnamon!',
        'Infusing the coconut milk with a whole cinnamon stick gives the pudding a gentle, warm aroma without making the spice flavour too strong. Finish with a light dusting of ground cinnamon for an extra hint of warmth.'
      ]
    ],
    finePrint: {
      'BEST EATEN': 'Tomorrow, once thoroughly chilled.',
      'MAKE AHEAD': 'Yes. This is a wonderful make-ahead dessert. Prepare the pudding the night before your gathering and keep it refrigerated until ready to serve.',
      STORAGE: 'Keep covered in an airtight container in the refrigerator for up to 3–4 days.',
      FREEZER: 'Freezing is not recommended. The cornstarch pudding may become watery or grainy after thawing.',
      REHEAT: 'Not recommended. Tembleque is traditionally served cold.'
    },
    tags:['Family & Tradition', 'Desserts', 'Puerto Rico', 'Caribbean', 'Tembleque', 'Coconut Pudding', 'Vegan', 'Dairy Free', 'Gluten Free', 'Christmas', 'New Year', 'Holiday Dessert', 'Make Ahead', 'Holiday Staples'],
    mainIngredients:['Coconut Milk', 'Cornstarch', 'Sugar', 'Cinnamon Stick', 'Ground Cinnamon', 'Shredded Coconut'],
    usualsCategory: ''
  },
  {
    slug: 'melktert',
    title: 'Melktert (South African Milk Tart)',
    seoTitle: 'South African Milk Tart',
    source: 'Family & Tradition',
    dish: 'Melktert',
    cuisine: 'South African',
    course: 'Desserts',
    courseDisplay: 'Desserts',
    categories: ['Desserts'],
    dateAdded: '2026-11-28',
    timeStamp: '10:52 PM',
    description: 'Traditional South African milk tart (melktert) featuring a buttery sweet crust, smooth stovetop milk-and-egg custard, and a classic cinnamon dusting.',
    heroImage: 'images/recipes/melktert/hero.jpg',
    heroImageAlt: 'Slice of melktert, a South African milk tart with a cinnamon-dusted custard, on a white plate, with the whole tart behind',
    recipeImage: 'images/recipes/melktert/recipe.jpg',
    recipeImageAlt: 'Whole melktert with a slice cut out, a bottle of milk and cinnamon sticks beside it',
    usCupFractions: true,
    stepQuantityConversion: true,
    story: `Do you have something sitting in your fridge that you bought ages ago and keep forgetting to use?

One day, I bought a carton of milk, thinking I would get through it pretty quickly. But somehow, it kept sitting there, and every time I opened the fridge, I felt a little pressure to finally use it.

So I started looking for something that could turn that leftover milk into something worth making. That’s when I came across **Melktert**, a traditional South African milk tart.

Made with a simple milk-and-egg custard, a sweet buttery crust, and its signature dusting of cinnamon, it is a dessert that feels both comforting and uncomplicated.

Melktert is enjoyed on many occasions, from afternoon tea and a sweet finish after dinner to holiday gatherings. Its gentle sweetness and familiar milky flavour make it easy to understand why it has remained a favourite for generations.

What makes it special is that final layer of cinnamon. It might look like a simple milk custard tart, but that little dusting brings everything together.

There are many variations, with some recipes adding vanilla, almond, or citrus peel. Some are baked with the custard, while others are chilled until set.

Tonight, I wanted something simple. So I’m making an easy, no-fuss version with a smooth stovetop custard and a delicate dusting of cinnamon.`,
    ingredientFile: [
      {
        name: 'WHOLE MILK',
        tag: 'THE WHITE HERO',
        details: [
          ['Flavour', 'Mild, creamy, and naturally sweet.'],
          ['BEST CHOICE', 'Whole milk (3.25%) for a richer, fuller custard.'],
          ['WHY HERE', 'Milk is the heart of Melktert, giving the filling its signature creamy flavour.'],
          ['SUBSTITUTE', '2% milk works, but the custard will be slightly less rich.']
        ]
      },
      {name: 'ICING SUGAR',
       tag: 'THE SECRET TO A TENDER CRUST',
       details: [
          ['FLAVOUR','Mild sweetness with no noticeable graininess.'],
          ['WHY HERE','Icing sugar has a fine texture that blends easily into the butter and flour, creating a delicate, tender, and slightly crumbly tart crust. It gives the pastry a finer texture than regular granulated sugar.'],
          ['SUBSTITUTE','Granulated sugar can be used, but the crust may have a slightly coarser texture. Replace the icing sugar with same amount of granulated sugar. Mix well with the butter to help the sugar dissolve.']
        ]},
      {
        name: 'CORNSTARCH',
        tag: 'THE THICKENING AGENT',
        details: [
          [
            'WHY HERE',
            'Works with the eggs to create a smooth, sliceable filling without using flour. Also, it gives the custard a silky, delicate consistency when properly cooked.'
          ],
          ['GOOD TO KNOW', 'Cook until gently bubbling for about a minute to remove the raw starch taste.'],
          [
            'SUBSTITUTE',
            'Tapioca starch can be used, but the custard will have a slightly chewier, more elastic texture.'
          ]
        ]
      },
      {
        name: 'GROUND CINNAMON',
        tag: 'THE FACE OF MELKTERT',
        details: [
          ['FLAVOUR', 'Warm, sweet, and gently aromatic.'],
          [
            'WHY HERE',
            'Cinnamon is the signature finishing touch that makes Melktert instantly recognisable.'
          ]
        ]
      }
    ],
    ingredients: [
      { group: 'SWEET CRUST' },
      { amount: 180, unit: 'g', imperialAmount: 1.5, imperialUnit: 'cup', item: 'All-purpose flour' },
      { amount: 40, unit: 'g', imperialAmount: 0.31, imperialUnit: 'cup', item: 'Icing sugar' },
      { amount: 2.5, unit: 'g', imperialAmount: 3/8, imperialUnit: 'tsp', item: 'Salt' },
      { amount: 113, unit: 'g', imperialAmount: 0.5, imperialUnit: 'cup', item: 'Unsalted butter, cold' },
      { amount: 18, unit: 'g', imperialAmount: 1, imperialUnit: 'large', item: 'Egg yolk' },
      { amount: 15, unit: 'ml', imperialAmount: 1, imperialUnit: 'tbsp', item: 'Cold water' },
      { group: 'MILK CUSTARD' },
      { amount: 500, unit: 'ml', imperialAmount: 2, imperialUnit: 'cup', item: 'Whole milk' },
      { amount: 23, unit: 'g', imperialAmount: 3, imperialUnit: 'tbsp', item: 'Cornstarch' },
      { amount: 63, unit: 'g', imperialAmount: 5, imperialUnit: 'tbsp', item: 'Sugar' },
      { amount: 1, unit: 'pinch', imperialAmount: 1, imperialUnit: 'pinch', item: 'Salt' },
      { amount: 114, unit: 'g', imperialAmount: 2, imperialUnit: 'large', item: 'Eggs' },
      { amount: 14, unit: 'g', imperialAmount: 1, imperialUnit: 'tbsp', item: 'Unsalted butter' },
      { amount: 5, unit: 'ml', imperialAmount: 1, imperialUnit: 'tsp', item: 'Vanilla extract' },
      { unit: '', imperialUnit: '', item: 'Ground cinnamon, for dusting' }
    ],
    stats: { prep: '35 mins', cook: '35 mins', chill: '4 hrs+', total: '5 hrs 10 mins+', serves: '6-8', pan: '9 inch / 23 cm tart pan', quiet: '⭐⭐⭐⭐⭐' },
    steps: [
      {
        number: '01',
        stepImageAlts: ['Flour, icing sugar and cubes of cold butter in a glass bowl', 'Butter rubbed into the flour with an egg yolk added to the crumbs', 'Shortcrust pastry crumbs coming together in a glass bowl', 'Soft pastry dough shaped into a disc'],
        title: 'MAKE THE DOUGH',
        clock: '10:52 PM',
        paragraphs: [
          'Combine {{qty:SWEET CRUST::All-purpose flour}} all-purpose flour, {{qty:SWEET CRUST::Icing sugar}} icing sugar, and {{qty:SWEET CRUST::Salt}} salt in a large bowl.',
          'Cut {{qty:SWEET CRUST::Unsalted butter, cold}} cold butter into small cubes and work it into the flour mixture until it resembles coarse crumbs.',
          'Add {{qty:SWEET CRUST::Egg yolk}} egg yolk and {{qty:SWEET CRUST::Cold water}} cold water. Mix until the dough starts to come together.',
          'Add more cold water, a little at a time, only if needed.',
          'Shape into a flat disc, wrap, and refrigerate until firm for about 30 mins.'
        ],
        stepNote: '**Midnight Shortcut:** Place the dough in the freezer for about 15 mins if you’re short on time, until firm enough to roll out.',
        stepImages: [
          'images/recipes/melktert/step-01-01.jpg',
          'images/recipes/melktert/step-01-02.jpg',
          'images/recipes/melktert/step-01-03.jpg',
          'images/recipes/melktert/step-01-04.jpg'
        ]
      },
      {
        number: '02',
        stepImageAlts: ['Pastry dough rolled out thin with a wooden rolling pin', 'Unbaked pastry shell pricked with a fork in the tart pan', 'Blind-baked pastry shell, golden brown with fork holes across the base'],
        title: 'BLIND-BAKE THE CRUST',
        clock: '11:37 PM',
        paragraphs: [
          'Preheat the oven to 175°C / 350°F.',
          'Roll the chilled dough to about 3 mm thick and fit it into a 23 cm tart pan.',
          'Prick the base with a fork, line with parchment paper, and fill with pie weights if you have them.',
          'Bake for 15 mins with the weights. Remove the weights and bake for another 5–10 mins, until the base looks dry and lightly golden.',
          'Let the tart shell cool completely.'
        ],
        stepImages: [
          'images/recipes/melktert/step-02-01.jpg',
          'images/recipes/melktert/step-02-02.jpg',
          'images/recipes/melktert/step-02-03.jpg'
        ]
      },
      {
        number: '03',
        stepImageAlts: ['Flour and cornstarch in a glass bowl', 'Egg yolk being whisked into the flour mixture', 'Smooth, pale yellow paste of egg and flour in a glass bowl'],
        title: 'PREPARE THE CUSTARD BASE',
        clock: '11:47 PM',
        paragraphs: [
          'In a mixing bowl, combine {{qty:MILK CUSTARD::Sugar}} sugar, {{qty:MILK CUSTARD::Cornstarch}} cornstarch, and {{qty:MILK CUSTARD::Salt}} salt.',
          'Add {{qty:MILK CUSTARD::Eggs}} eggs and whisk until smooth and completely lump-free.',
          'Meanwhile, heat {{qty:MILK CUSTARD::Whole milk}} milk in a saucepan over medium heat until steaming, with small bubbles forming around the edges. Do not boil.'
        ],
        stepImages: [
          'images/recipes/melktert/step-03-01.jpg',
          'images/recipes/melktert/step-03-02.jpg',
          'images/recipes/melktert/step-03-03.jpg'
        ]
      },
      {
        number: '04',
        stepImageAlts: ['Warm milk poured slowly into the egg and flour mixture while whisking', 'Milk custard whisked smooth in a saucepan', 'Vanilla added to the thickening custard in the saucepan', 'Thick, glossy custard whisked in the saucepan'],
        title: 'COOK THE CUSTARD',
        clock: '11:57 PM',
        paragraphs: [
          'Slowly pour the warm milk into the egg mixture while whisking continuously.',
          'Return the mixture to the saucepan and cook over medium-low heat, whisking constantly and scraping the bottom and corners.',
          'Once the custard thickens and large bubbles appear, continue cooking for another minute while whisking.',
          'Remove from the heat.',
          'Add {{qty:MILK CUSTARD::Unsalted butter}} butter and {{qty:MILK CUSTARD::Vanilla extract}} vanilla, then whisk until smooth and glossy.'
        ],
        stepImages: ['images/recipes/melktert/step-04-01.jpg', 'images/recipes/melktert/step-04-02.jpg','images/recipes/melktert/step-04-03.jpg','images/recipes/melktert/step-04-04.jpg']
      },
      {
        number: '05',
        stepImageAlts: ['Warm custard poured into the baked pastry shell'],
        title: 'FILL THE TART & CHILL',
        clock: '12:05 AM',
        paragraphs: [
          'Pour the warm custard into the cooled tart shell.',
          'Smooth the surface with a spatula.',
          'Let the tart cool until it is no longer steaming.',
          'Refrigerate for at least 4 hours, preferably overnight, until fully set.'
        ],
        stepImages: ['images/recipes/melktert/step-05-01.jpg']
      },
      {
        number: '06',
        stepImageAlts: ['Finished melktert with a golden pastry crust, dusted with ground cinnamon'],
        title: 'DUST WITH CINNAMON',
        clock: 'NEXT DAY',
        paragraphs: ['Dust lightly and evenly with ground cinnamon, and serve chilled.'],
        stepImages: ['images/recipes/melktert/step-06-01.jpg']
      }
    ],
    notes: [
      [
        'WHY WE TEMPER THE CUSTARD',
        'At first, heating the milk, pouring it into the egg mixture, and then returning everything to the saucepan may seem like an unnecessary extra step. But this tempering method is one of the most reliable ways to make a smooth custard.\n\nGradually adding the warm milk to the egg mixture raises its temperature gently, helping prevent the eggs from scrambling. Returning the mixture to the saucepan then allows the custard to thicken evenly over controlled heat.\n\nOnce the custard becomes thick and large bubbles begin to appear, keep whisking and cook for about one more minute. This helps fully cook the cornstarch, remove its raw taste, and create a smooth custard that sets beautifully when chilled.\n\nKeep whisking throughout to prevent lumps and stop the custard from sticking to the bottom of the pan.'
      ]
    ],
    finePrint: {
      'BEST EATEN': 'Tomorrow, after chilling thoroughly.',
      'MAKE AHEAD': 'Yes. Prepare the tart the day before serving so it has time to chill thoroughly.',
      STORAGE: 'Cover and refrigerate for up to 3 days. Keep chilled until ready to serve.',
      FREEZER: 'Freezing is not recommended. The custard may become watery or grainy after thawing, and the crust may lose its crisp texture.',
      REHEAT: 'Not recommended. Melktert is traditionally enjoyed chilled or at room temperature.'
    },
    tags: ['Family & Tradition', 'Desserts', 'South African', 'Melktert', 'Milk Tart', 'Custard Tart', 'Cinnamon', 'Homemade Dessert', 'Make Ahead', 'Holiday Staples'],
    mainIngredients:['Whole Milk', 'Eggs', 'Cornstarch', 'Sugar', 'Butter', 'All-Purpose Flour', 'Icing Sugar', 'Cinnamon'],
    usualsCategory: ''
  },
  {
    slug: 'brown-butter-maple-pecan-pie',
    title: 'Brown Butter Maple Pecan Pie',
    seoTitle: 'Pecan Pie without Corn Syrup',
    source: 'Midnight Experiment',
    sourceSecondary: 'Family & Tradition',
    dish: 'Pecan Pie Without Corn Syrup',
    cuisine: 'American',
    cuisineSecondary: 'Canadian',
    course: 'Baking',
    courseDisplay: 'Baking, Desserts',
    categories: ['Baking', 'Desserts'],
    dateAdded: '2026-11-29',
    timeStamp: '12:43 AM',
    description: 'Rich maple pecan pie made without corn syrup, combining nutty brown butter, pure maple syrup, brown sugar, and toasted pecans in a flaky pie crust.',
    heroImage: 'images/recipes/brown-butter-maple-pecan-pie/hero.jpg',
    heroImageAlt: 'Brown butter maple pecan pie with a slice cut out, a pie server and a slice on a plate, on a lace tablecloth',
    recipeImage: 'images/recipes/brown-butter-maple-pecan-pie/recipe.jpg',
    recipeImageAlt: 'Slice of brown butter maple pecan pie with whipped cream on a white plate, with the whole pie and a pie server behind it',
    usesUsual:'building-block-pie-crust',
    usCupFractions: true,
    stepQuantityConversion: true,
    story: `It’s the holiday season!

While exploring holiday desserts from around the world, I came across pecan pie, a traditional holiday dessert in the United States and Canada. Its signature gooey filling, traditionally made with corn syrup and butter, sounded absolutely delicious.

Now, there’s nothing wrong with corn syrup itself, but personally, it’s not really my thing. So I wanted to create my own version.

This pie takes a slightly different direction from the traditional American pecan pie:

☆No corn syrup — maple syrup instead.
☆Brown butter adds a deep, nutty aroma that balances the sweetness.
☆Brown sugar brings rich caramel notes.
☆Plenty of pecans make the filling wonderfully nutty and rich.

Of course, without corn syrup, the texture isn’t exactly the same as a classic pecan pie. I used a little cornstarch to help stabilize the filling and create a smooth, gooey, caramel-like texture.

Before settling on the recipe, I asked someone whose taste I really trust (she’s a wonderful baker!). She loved the pie, but pointed out that it wasn’t quite a traditional pecan pie.

Fair enough. I decided to give it a name of its own: **Brown Butter Maple Pecan Pie**.

It’s not meant to be a traditional pecan pie. It’s my own midnight interpretation, inspired by a holiday classic and made with flavours I love. Not too sweet (at least, that’s what my Canadian taste testers say!), this pie is lovely with a cup of coffee — even for breakfast.

I hope you’ll enjoy this little twist as much as I do!`,
    ingredientFile: [
      {
        name: 'PECANS',
        tag: 'THE STAR OF THE PIE',
        details: [
          [
            'FLAVOUR',
            'Pecans have a naturally buttery, mildly sweet, and nutty flavour that pairs beautifully with maple syrup and brown butter.'
          ],
          [
            'WHY HERE',
            'Chopped pecans are mixed into the filling, while whole pecan halves are arranged on top for contrasting textures and a beautiful finish.'
          ],
          [
            'BEST CHOICE',
            'Toasted pecans! Lightly toasting them before baking deepens their nutty aroma and brings out their natural sweetness.'
          ]
        ]
      },
      {
        name: 'MAPLE SYRUP',
        tag: 'A NATURALLY RICH SWEETNESS',
        details: [
          [
            'FLAVOUR',
            'Pure maple syrup adds a warm, woody sweetness that pairs beautifully with pecans and brown butter.'
          ],
          [
            'WHY HERE',
            'It replaces corn syrup in this recipe, giving the filling a distinctive maple-forward flavour.'
          ],
          [
            'BEST CHOICE',
            'Dark maple syrup (Robust Taste) adds a deeper maple flavour that stands up beautifully to the brown butter and toasted pecans. Amber maple syrup (Rich Taste) also works well for a more delicate flavour.'
          ],
          [
            'SUBSTITUTION',
            'Honey can replace maple syrup in the same amount, but it will give the pie a different floral sweetness and flavour.'
          ]
        ]
      },
      {
        name: 'UNSALTED BUTTER',
        tag: 'THE RICH, NUTTY DEPTH',
        details: [
          ['FLAVOUR', 'Butter adds richness and a creamy, rounded flavour to the filling.'],
          [
            'WHY BROWN',
            'Cooking butter until its milk solids turn golden brown creates a toasted, nutty aroma that adds depth to the pie.'
          ],
          [
            'TECHNIQUE',
            'Watch carefully near the end, as the milk solids can burn quickly. Remove from the heat as soon as they turn golden brown.'
          ],
          [
            'SALTED OR UNSALTED',
            'Either can be used. Unsalted butter is recommended because it allows you to control the amount of salt in the recipe.'
          ]
        ]
      },
      {
        name: 'LIGHT BROWN SUGAR',
        tag: 'THE DEEP CARAMEL SWEETNESS',
        details: [
          ['FLAVOUR', 'Brown sugar adds molasses notes and a warm, caramel-like flavour to the filling.'],
          ['MEASURING TIP', 'When measuring by cups, pack the brown sugar firmly into the measuring cup.'],
          [
            'SUBSTITUTION',
            'Dark brown sugar can be used for a deeper molasses flavour and a richer caramel note.'
          ]
        ]
      },
      {
        name: 'CORNSTARCH',
        tag: 'A LITTLE HELPER WITH SETTING',
        details: [
          [
            'WHY HERE',
            'A small amount helps stabilize the filling and gives it a smoother, more cohesive texture while keeping it rich and gooey.'
          ],
          [
            'MIXING TIP',
            'Whisk the cornstarch together with the brown sugar to prevent lumps. Alternatively, dissolve the cornstarch in a small amount of maple syrup before adding it to the filling.'
          ]
        ]
      }
    ],
    ingredients: [
      {group:'PIE CRUST',usualSlug:'building-block-pie-crust',usualLabel:'Building Block Pie Crust'},
      { group: 'FILLING' },
      { amount: 100, unit: 'g', imperialAmount: 1, imperialUnit: 'cup', item: 'Pecans, toasted, chopped' },
      { amount: 76, unit: 'g', imperialAmount: 1/3, imperialUnit: 'cup', item: 'Unsalted butter' },
      { amount: 140, unit: 'g', imperialAmount: 2/3, imperialUnit: 'cup', item: 'Light brown sugar' },
      { amount: 83.33, unit: 'ml', imperialAmount: 1/3, imperialUnit: 'cup', item: 'Maple syrup' },
      { amount: 171, unit: 'g', imperialAmount: 3, imperialUnit: 'large', item: 'Eggs' },
      { amount: 5, unit: 'g', imperialAmount: 2, imperialUnit: 'tsp', item: 'Cornstarch' },
      { amount: 5, unit: 'ml', imperialAmount: 1, imperialUnit: 'tsp', item: 'Vanilla extract' },
      { amount: 3, unit: 'g', imperialAmount: 1/2, imperialUnit: 'tsp', item: 'Salt' },
      { group: 'TOPPING (OPTIONAL)' },
      { amount: 100, unit: 'g', imperialAmount: 1, imperialUnit: 'cup', item: 'Pecan halves, toasted' }
    ],
    stats: { prep: '1 hr', cook: '45 mins', chill: '1 hr+', total: '2 hrs 45 mins+', serves: '6-8', pan: '9 inch / 23 cm pie dish', quiet: '⭐⭐⭐⭐' },
    steps: [
      {
        number: '01',
        stepImageAlts: ['Pecan halves spread on a dark baking sheet before toasting'],
        title: 'TOAST THE PECANS',
        clock: '12:43 AM',
        paragraphs: [
          'Preheat the oven to 175°C / 350°F.',
          'Spread {{qty:FILLING::Pecans, toasted, chopped}} pecans (for the filling) and {{qty:TOPPING (optional)::Pecan halves, toasted}} pecan halves (for the topping) on a baking sheet. Toast for 5–10 mins, until fragrant.',
          'Let cool completely. Roughly chop the filling pecans and keep the pecan halves whole for the topping.'
        ],
        stepImages: ['images/recipes/brown-butter-maple-pecan-pie/step-01-01.jpg']
      },
      {
        number: '02',
        stepImageAlts: ['Unbaked pie crust pricked with a fork in a glass pie dish', 'Partially blind-baked pie crust, pale golden and set'],title: 'MAKE THE CRUST',
        clock: '12:45 AM',
        paragraphs: [
          'While the pecans toast, start making Building Block Pie Crust (OPTION B — PARTIAL BLIND-BAKE).','Line the chilled pie crust with parchment paper and fill with pie weights or dried beans. Blind-bake for 10 mins, then remove the weights and bake for another 5 mins until the crust is lightly golden.','(Alternatively, prick the base with a fork and bake for 15 minutes without weights.)',
          'Let the crust cool completely before filling.'
        ],
        
        stepNote: '**Midnight Shortcut:** Use a good-quality store-bought pie crust and skip the blind-baking step. Tonight is about the filling.',
        stepImages:['images/recipes/building-block-pie-crust/step-04-01.jpg','images/recipes/building-block-pie-crust/step-04-02.jpg']},
      {
        number: '03',
        stepImageAlts: ['A block of butter melting in a small saucepan', 'Butter browned to a deep golden color with toasted milk solids in the saucepan'],
        title: 'BROWN THE BUTTER',
        clock: '1:15 AM',
        paragraphs: [
          'Place {{qty:FILLING::Unsalted butter}} butter in a small saucepan over medium heat.',
          'Melt, stirring occasionally, until the butter foams and the milk solids turn golden brown. It should smell nutty and toasted.',
          'Immediately remove from the heat and let cool.'
        ],
        stepNote: '★ Watch carefully once the butter begins to brown, as the milk solids can burn quickly.',
        stepImages: [
          'images/recipes/brown-butter-maple-pecan-pie/step-03-01.jpg',
          'images/recipes/brown-butter-maple-pecan-pie/step-03-02.jpg'
        ]
      },
      {
        number: '04',
        stepImageAlts: ['Eggs, brown sugar and cornstarch in a glass bowl before whisking', 'Brown sugar and egg mixture whisked smooth with brown butter poured in', 'Maple syrup and brown butter whisked into the filling', 'Chopped pecans stirred into the glossy maple filling in the bowl'],
        title: 'PREPARE THE FILLING',
        clock: '1:20 AM',
        paragraphs: [
          'In a large mixing bowl, whisk {{qty:FILLING::Eggs}} eggs, and then add {{qty:FILLING::Light brown sugar}} brown sugar and {{qty:FILLING::Cornstarch}} cornstarch. Whisk gently until evenly combined and no dry pockets remain.',
          'Gradually whisk in {{qty:FILLING::Maple syrup}} maple syrup, followed by cooled brown butter. Add {{qty:FILLING::Vanilla extract}} vanilla extract and {{qty:FILLING::Salt}} salt, mixing gently until smooth.',
          'Stir in {{qty:FILLING::Pecans, toasted, chopped}} chopped pecans with a spatula until evenly distributed.'
        ],
        stepImages: [
          'images/recipes/brown-butter-maple-pecan-pie/step-04-01.jpg',
          'images/recipes/brown-butter-maple-pecan-pie/step-04-02.jpg',
          'images/recipes/brown-butter-maple-pecan-pie/step-04-03.jpg',
          'images/recipes/brown-butter-maple-pecan-pie/step-04-04.jpg'
        ]
      },
      {
        number: '05',
        stepImageAlts: ['Pecan filling poured into a blind-baked pie crust', 'A hand arranging pecan halves in a circular pattern over the pie filling'],
        title: 'ASSEMBLE & BAKE',
        clock: '1:25 AM',
        paragraphs: [
          'Pour the filling into the blind-baked pie crust.',
          'Arrange the reserved pecan halves over the surface in a decorative pattern.',
          'Bake at 175°C / 350°F for approximately 30–40 mins, until the edges are set and the centre still has a slight wobble.',
          'If the crust edges and the pecans on top brown too quickly, cover them loosely with foil.'
        ],
        stepImages: [
          'images/recipes/brown-butter-maple-pecan-pie/step-05-01.jpg',
          'images/recipes/brown-butter-maple-pecan-pie/step-05-02.jpg'
        ]
      },
      {
        number: '06',
        stepImageAlts: ['Baked brown butter maple pecan pie covered in glossy pecan halves'],
        title: 'COOL AND SET',
        clock: '1:55 AM',
        paragraphs: [
          'Remove the pie from the oven and allow it to cool until the filling has settled.',
        ],
        stepImages: ['images/recipes/brown-butter-maple-pecan-pie/step-06-01.jpg']
      }
    ],
    notes: [
      [
        'A Different Kind of Pecan Pie',
        'This pie is inspired by the classic American pecan pie, but it is not intended to be an exact traditional version. Without corn syrup, the filling has a different texture and flavour, with maple syrup and brown butter taking centre stage.'
      ],
      [
        'The Importance of Brown Butter',
        'Brown butter adds a toasted, nutty aroma that complements the pecans. Remove it from the heat as soon as the milk solids turn golden brown to avoid bitterness.'
      ],
      [
        'Uneven Surface?',
        'Because this recipe uses maple syrup instead of corn syrup, the filling may puff up unevenly during baking, creating raised and sunken areas on the surface.\n\nDon’t worry! As the pie cools, steam escapes and the filling settles and contracts, which may make some of the unevenness less noticeable.\n\nTry to distribute the filling evenly throughout the crust and arrange the pecans in a relatively uniform layer. Areas with more pecans may heat and puff differently from areas with fewer nuts.'
      ],
      [
        'Avoid Overbaking',
        'Be careful not to overbake the pie. The eggs provide much of the structure, and excessive baking can cause the filling to become firm and contract as it cools, sometimes leaving a noticeably sunken centre.\n\nThe pie is ready when the edges are set but the centre still has a slight wobble. It will continue to set as it cools.'
      ]
    ],
    finePrint: {
      'BEST EATEN': 'Tonight AND Tomorrow. Best served at room temperature, with the filling fully set.',
      'MAKE AHEAD': 'Yes.',
      STORAGE: 'Cover and refrigerate for up to 4 days.',
      FREEZER: 'Freeze tightly wrapped slices for up to 2 months. Thaw overnight in the refrigerator.',
      REHEAT: 'Warm individual slices in a 150°C / 300°F oven for about 8–10 mins.'
    },
    tags:['Midnight Experiment', 'Family & Tradition', 'Baking', 'Desserts', 'American', 'Canadian', 'Pecan Pie', 'Maple Pecan Pie', 'No Corn Syrup', 'Corn Syrup Free', 'Brown Butter', 'Maple Syrup', 'Pecans', 'Thanksgiving', 'Christmas', 'Holiday Staples'],
    mainIngredients:['Pecans', 'Maple Syrup', 'Unsalted Butter', 'Light Brown Sugar', 'Eggs', 'Cornstarch'],
    usualsCategory: ''
  },
  {
    slug: 'pf-changs-chicken-lettuce-wraps',
    heroImageAlt: 'Hand holding a romaine lettuce leaf filled with chicken lettuce wrap filling',
    title: 'P.F. Chang’s Chicken Lettuce Wraps',
    source: 'Restaurant',
    original: 'P.F. Chang’s',
    dish: 'Chang’s Chicken Lettuce Wraps',
    cuisine: 'American',
    cuisineSecondary: 'Chinese',
    course: 'Appetizers',
    courseDisplay: 'Appetizers, Main Dishes',
    categories: ['Appetizers', 'Main Dishes'],
    dateAdded: '2026-12-02',
    timeStamp: '9:01 PM',
    description: 'P.F. Chang’s-inspired chicken lettuce wraps with savoury minced chicken, shiitake mushrooms, crunchy water chestnuts, and umami sauce in crisp romaine cups.',
    recipeImage: 'images/recipes/pf-changs-chicken-lettuce-wraps/recipe.jpg',
    recipeImageAlt: 'Romaine lettuce cups filled with chicken lettuce wrap filling on a white plate',
    usCupFractions: true,
    stepQuantityConversion: true,
    story: `One day, I was watching my favourite YouTuber’s vlog about her trip to N.Y.C. During her stay, she visited P.F. Chang’s several times. The first time, she ordered their famous Chicken Lettuce Wraps to share with her friend. Apparently, they were so good that when she went back again, she ordered a whole serving just for herself! That definitely caught my attention.

The wraps looked so delicious, and I immediately wanted to try them. There was just one problem: there is no P.F. Chang’s in Toronto. So, naturally, I decided to make my own version at home.

I can’t say this recipe is an exact copycat of P.F. Chang’s Chicken Lettuce Wraps, but I can tell you that I really enjoyed making and eating them. They’re light, fresh, and full of flavour, especially when you spoon the warm chicken mixture into crisp, cool romaine lettuce leaves.

What I particularly love about this recipe is the combination of textures and flavours. The chicken filling is savoury and packed with umami from mushroom bouillon and finely chopped shiitake mushrooms. Water chestnuts add little pops of crunch, which make every bite more interesting. Wrapped in fresh romaine lettuce, the whole thing feels surprisingly refreshing and not too heavy.

I also love how easy they are to put together. You don’t need anything fancy, and they’re fun to eat, too. Just spoon the filling into a lettuce leaf, wrap it up, and take a bite!

Now, I’m curious to know how close my version is to the original. If you’ve ever tried P.F. Chang’s Chicken Lettuce Wraps, let me know what you think! I’d love to hear how they compare.`,
    ingredientFile: [
      {
        name: 'MUSHROOM BOUILLON CUBE',
        tag: 'CONCENTRATED UMAMI BOOST',
        details: [
          ['FLAVOUR', 'Rich, earthy mushroom depth that mirrors commercial mushroom stock concentrates.'],
          [
            'WHY HERE',
            'Adds savoury complexity to the reduced-water sauce without introducing extra liquid.'
          ],
          [
            'TECHNIQUE',
            'Finely crush the cube portion and dissolve it in lukewarm water before whisking in the cornstarch and remaining liquids.'
          ],
          [
            'SUBSTITUTE',
            'If using dried shiitake mushrooms, you can use the soaking liquid instead of water, or swap in another bouillon cube. If using mushroom broth or other broth, use 2 tbsp / 30 ml in place of water.'
          ]
        ]
      },
      {
        name: 'SHIITAKE MUSHROOMS',
        tag: 'FRESH UMAMI BOOST',
        details: [
          ['FLAVOUR', 'Woody, savoury aroma that blends seamlessly with ground chicken.'],
          ['TECHNIQUE','Cook off their moisture completely in the skillet before adding the chicken so the final glaze stays thick and glossy, and the mushroom flavour becomes concentrated.'],
          ['SUBSTITUTE', 'Rehydrated dried shiitake mushrooms, cremini mushrooms, or white button mushrooms.']
        ]
      },
      {
        name: 'WATER CHESTNUTS',
        tag: 'THE SIGNATURE CRUNCH',
        details: [
          [
            'FLAVOUR',
            'Crisp, snappy, and refreshing even after stir-frying, providing essential contrast to the tender ground chicken.'
          ],
          [
            'WHY HERE',
            'Added near the end of the vegetable sauté so they stay crunchy and do not release excess liquid into the pan.'
          ],
          [
            'SUBSTITUTE',
            'Canned bamboo shoots (in water) can provide a similar crunchy texture, though they have a stronger flavour than water chestnuts and will subtly change the overall taste.'
          ]
        ]
      },
      {
        name: 'LIGHT BROWN SUGAR',
        tag: 'WARM CARAMEL NOTES',
        details: [
          ['FLAVOUR', 'Mild caramel sweetness with subtle molasses undertones that round out the salty soy and oyster sauces.'],
          ['WHY HERE', 'Adds body and depth to the glaze while keeping the sweetness balanced.'],
          ['BEST CHOICE', 'Pack lightly into the measuring spoon for accurate sweetness.'],
          ['SUBSTITUTE','Dark brown sugar can be used, though its stronger molasses flavour may make the sauce slightly heavier. If you have neither brown sugar nor molasses, simply use granulated sugar.'
          ]
        ]
      },
      {
        name: 'MOLASSES',
        tag: 'THE SECRET TO THE DARK GLAZE',
        details: [
          ['FLAVOUR', 'Rich, bittersweet depth that balances the tangy vinegar and savoury umami notes.'],
          [
            'WHY HERE',
            'Gives the sauce deep flavour plus P.F. Chang’s signature dark mahogany colour without needing dark soy sauce.'
          ],
          ['SUBSTITUTE', 'Dark brown sugar (increase slightly and reduce granulated sugar) or a splash of dark soy sauce.']
        ]
      },
      {
        name: 'WHITE VINEGAR',
        tag: 'THE BRIGHT FINISH',
        details: [
          ['FLAVOUR', 'Clean, sharp acidity that cuts through the richness of the sweet and savoury glaze.'],
          ['WHY HERE', 'Balances the three types of sugar so the sauce tastes bright and addictive rather than heavy.'],
          ['SUBSTITUTE', 'Rice vinegar (unseasoned) or apple cider vinegar in the same amount.']
        ]
      },
      {
        name: 'SHAOXING WINE OR SAKE',
        tag: 'AROMATIC DEPTH',
        details: [
          ['FLAVOUR', 'Subtle fermented warmth and complexity typical of restaurant-style stir-fries.'],
          ['WHY HERE', 'Removes any raw poultry notes and gives the sauce an authentic wok-fried aroma.'],
          ['BEST CHOICE', 'Chinese Shaoxing cooking wine for classic flavour, or Japanese sake for a slightly cleaner finish.'],
          ['SUBSTITUTE', 'Dry sherry, or omit and replace with an equal amount of water or broth.']
        ]
      },
      {
        name: 'ROMAINE LETTUCE',
        tag: 'CRISP & REFRESHING CUP',
        details: [
          ['FLAVOUR', 'Cool, mild, and refreshing crunch that balances the hot, savoury chicken filling.'],
          ['WHY HERE', 'Romaine is longer and crisper than iceberg lettuce, and its natural centre rib forms a sturdy boat shape that holds the filling neatly.'],
          ['BEST CHOICE', 'Use the crisp, medium-sized inner leaves for the best boat shape and crunch.'],
          ['SUBSTITUTE', 'Iceberg lettuce cups or butter (Boston/Bibb) lettuce leaves.']
        ]
      }
    ],
    ingredients: [
      { group: 'CHICKEN FILLING' },
      { amount: 454, unit: 'g', imperialAmount: 1, imperialUnit: 'lb', item: 'Ground chicken' },
      { amount: 100, unit: 'g', imperialAmount: 1, imperialUnit: 'cup', item: 'Shiitake mushrooms, finely diced' },
      { amount: 115, unit: 'g', imperialAmount: 0.5, imperialUnit: 'cup', item: 'Water chestnuts, drained and diced' },
      { amount: 70, unit: 'g', imperialAmount: 0.5, imperialUnit: 'medium', item: 'Yellow onion, finely diced' },
      { amount: 5, unit: 'g', imperialAmount: 1, imperialUnit: 'clove', item: 'Garlic, minced' },
      { amount: 5, unit: 'g', imperialAmount: 1, imperialUnit: 'tsp', item: 'Fresh ginger, minced' },
      { amount: 55, unit: 'g', imperialAmount: 1, imperialUnit: 'small bunch', item: 'Green onions, sliced' },
      { amount: 15, unit: 'ml', imperialAmount: 1, imperialUnit: 'tbsp', item: 'Vegetable oil' },
      { group: 'CHICKEN LETTUCE WRAP SAUCE' },
      { amount: 3, unit: 'g', imperialAmount: 0.3333, imperialUnit: 'cube', item: 'Mushroom bouillon cube, finely crushed' },
      { amount: 30, unit: 'ml', imperialAmount: 2, imperialUnit: 'tbsp', item: 'Water, lukewarm' },
      { amount: 30, unit: 'ml', imperialAmount: 2, imperialUnit: 'tbsp', item: 'Light soy sauce' },
      { amount: 30, unit: 'ml', imperialAmount: 2, imperialUnit: 'tbsp', item: 'Oyster sauce' },
      { amount: 12.5, unit: 'g', imperialAmount: 1, imperialUnit: 'tbsp', item: 'Granulated sugar' },
      { amount: 9, unit: 'g', imperialAmount: 2, imperialUnit: 'tsp', item: 'Light brown sugar' },
      { amount: 6, unit: 'g', imperialAmount: 1, imperialUnit: 'tsp', item: 'Molasses' },
      { amount: 10, unit: 'ml', imperialAmount: 2, imperialUnit: 'tsp', item: 'Distilled white vinegar' },
      { amount: 10, unit: 'ml', imperialAmount: 2, imperialUnit: 'tsp', item: 'Shaoxing wine or sake' },
      { amount: 5, unit: 'g', imperialAmount: 2, imperialUnit: 'tsp', item: 'Cornstarch' },
      { amount: 4, unit: 'g', imperialAmount: 1, imperialUnit: 'clove', item: 'Garlic, minced' },
      { amount: 2.5, unit: 'ml', imperialAmount: 0.5, imperialUnit: 'tsp', item: 'Sesame oil' },
      { amount: 0.5, unit: 'g', imperialAmount: 1/8, imperialUnit: 'tsp', item: 'White pepper' },
      { group: 'TO SERVE' },
      { amount: 1, unit: 'head', imperialAmount: 1, imperialUnit: 'head', item: 'Romaine lettuce' }
    ],
    stats: { prep: '7 mins', cook: '13 mins', total: '20 mins', serves: '4', quiet: '⭐⭐⭐⭐' },
    steps: [
      {number: '01',
        stepImageAlts: ['Diced water chestnuts, mushrooms, onion, garlic and scallion in separate piles on a wooden cutting board'],
        title: 'PREP THE VEGETABLES',
        clock: '9:01 PM',
        paragraphs: [
          'Finely dice {{qty:CHICKEN FILLING::Shiitake mushrooms, finely diced}} mushrooms, {{qty:CHICKEN FILLING::Water chestnuts, drained and diced}} water chestnuts, and {{qty:CHICKEN FILLING::Yellow onion, finely diced}} onion into small, even pieces.',
          'Mince {{qty:CHICKEN FILLING::Garlic, minced}} (for the filling) + {{qty:CHICKEN LETTUCE WRAP SAUCE::Garlic, minced}} (for the sauce) garlic and {{qty:CHICKEN FILLING::Fresh ginger, minced}} ginger, and thinly slice {{qty:CHICKEN FILLING::Green onions, sliced}} green onions.'],
        stepImages: ['images/recipes/pf-changs-chicken-lettuce-wraps/step-01-01.jpg']
      },
      {
        number: '02',
        stepImageAlts: ['Dark stir-fry sauce whisked in a white bowl with a green whisk'],
        title: 'PREP THE SAUCE',
        clock: '9:06 PM',
        paragraphs: [
          'In a small bowl, dissolve {{qty:CHICKEN LETTUCE WRAP SAUCE::Mushroom bouillon cube, finely crushed}} mushroom bouillon cube in {{qty:CHICKEN LETTUCE WRAP SAUCE::Water, lukewarm}} lukewarm water until no solid bits remain.',
          'Add {{qty:CHICKEN LETTUCE WRAP SAUCE::Light soy sauce}} light soy sauce, {{qty:CHICKEN LETTUCE WRAP SAUCE::Oyster sauce}} oyster sauce, {{qty:CHICKEN LETTUCE WRAP SAUCE::Granulated sugar}} granulated sugar, {{qty:CHICKEN LETTUCE WRAP SAUCE::Distilled white vinegar}} white vinegar, {{qty:CHICKEN LETTUCE WRAP SAUCE::Light brown sugar}} brown sugar, {{qty:CHICKEN LETTUCE WRAP SAUCE::Molasses}} molasses, and {{qty:CHICKEN LETTUCE WRAP SAUCE::Shaoxing wine or sake}} Shaoxing sake or sake, whisking until the sugars dissolve.',
          'Add {{qty:CHICKEN LETTUCE WRAP SAUCE::Cornstarch}} cornstarch and whisk until completely smooth, then stir in {{qty:CHICKEN LETTUCE WRAP SAUCE::Garlic, minced}} garlic, {{qty:CHICKEN LETTUCE WRAP SAUCE::Sesame oil}} sesame oil, and {{qty:CHICKEN LETTUCE WRAP SAUCE::White pepper}} white pepper. Set aside.'
        ],
        stepImages: ['images/recipes/pf-changs-chicken-lettuce-wraps/step-02-01.jpg']
      },
      {
        number: '03',
        stepImageAlts: ['Diced onion sautéing in a nonstick skillet', 'Onion with garlic, ginger and mushrooms browning in the skillet', 'Sautéed vegetables with water chestnuts cooked down in the skillet'],
        title: 'SAUTÉ THE VEGETABLES',
        clock: '9:10 PM',
        paragraphs: [
          'Heat {{qty:CHICKEN FILLING::Vegetable oil}} oil in a large skillet or wok over medium-high heat.',
          'Add onion and sauté for approximately 1 minute, then add garlic and ginger and cook for 30 seconds until fragrant.',
          'Add shiitake mushrooms and cook for 2–3 mins until all excess moisture has evaporated.',
          'Add water chestnuts and stir-fry for another minute.'
        ],
        stepNote: '**Midnight Tips:** Cook the shiitake mushrooms until their moisture completely evaporates before moving on.',
        stepImages: [
          'images/recipes/pf-changs-chicken-lettuce-wraps/step-03-01.jpg',
          'images/recipes/pf-changs-chicken-lettuce-wraps/step-03-02.jpg',
          'images/recipes/pf-changs-chicken-lettuce-wraps/step-03-03.jpg'
        ]
      },
      {
        number: '04',
        stepImageAlts: ['Raw ground chicken added next to the vegetables in the pan', 'Ground chicken broken up and cooking with the vegetables in the pan'],
        title: 'ADD THE CHICKEN',
        clock: '9:16 PM',
        paragraphs: [
          'Push the vegetables to one side of the pan and add {{qty:CHICKEN FILLING::Ground chicken}} ground chicken to the empty space.',
          'Break it apart with a spatula and cook, stirring frequently, until no longer pink and any released pan liquid has evaporated.'
        ],
        stepImages: [
          'images/recipes/pf-changs-chicken-lettuce-wraps/step-04-01.jpg',
          'images/recipes/pf-changs-chicken-lettuce-wraps/step-04-02.jpg'
        ]
      },
      {
        number: '05',
        stepImageAlts: ['Chicken and vegetables glazed with the sauce in the skillet', 'Finished lettuce wrap filling with scallion greens stirred in'],
        title: 'ADD THE SAUCE',
        clock: '9:20 PM',
        paragraphs: [
          'Give the prepared sauce a thorough stir to redistribute the cornstarch, then pour it directly into the pan.',
          'Toss continuously over medium to medium-high heat for 1–2 mins until the sauce thickens into a dark, glossy glaze that coats the chicken and vegetables evenly.',
          'Add green onion, stir briefly, and remove from heat.'
        ],
        stepNote: '**Midnight Tips:** The cornstarch settles quickly, so always give the sauce a thorough remix right before pouring it into the pan.',
        stepImages: [
          'images/recipes/pf-changs-chicken-lettuce-wraps/step-05-01.jpg',
          'images/recipes/pf-changs-chicken-lettuce-wraps/step-05-02.jpg'
        ]
      },
      {
        number: '06',
        stepImageAlts: ['Chicken filling on a white plate next to crisp romaine lettuce leaves'],
        title: 'WRAP IN ROMAINE LETTUCE AND SERVE',
        clock: '9:23 PM',
        paragraphs: [
          'Carefully separate the leaves from {{qty:TO SERVE::Romaine lettuce}} romaine lettuce, wash under cold running water, and dry thoroughly.',
          'Trim any tough stem ends if necessary and refrigerate until crisp and ready to serve.',
          'Arrange the chilled romaine lettuce cups on a serving platter alongside the hot chicken filling so everyone can spoon and wrap to order ☆彡'
        ],
        stepImages: ['images/recipes/pf-changs-chicken-lettuce-wraps/step-06-01.jpg']
      }
    ],
    notes: [
      [
        'Umami + Umami',
        'Layering mushroom bouillon, fresh shiitake mushrooms, and oyster sauce builds deep, restaurant-style umami without needing MSG or heavy sauces.'
      ],
      [
        'Complex Sweetness',
        'This sauce uses three kinds of sweetness—granulated sugar, light brown sugar, and molasses—for depth and colour, while distilled white vinegar sharpens the finish so it never tastes overly sweet.'
      ],
      [
        'Why No Hoisin Sauce?',
        'Many copycat recipes rely on hoisin sauce, likely as a shortcut to get that thick texture and dark colour. However, P.F. Chang’s own bottled lettuce wrap sauce actually doesn’t contain hoisin sauce—so this Midnight Experiment stays faithful to the real ingredient profile by building colour and body with molasses, oyster sauce, and cornstarch instead.'
      ]
    ],
    finePrint: {
      'BEST EATEN': 'Tonight. Immediately while the filling is piping hot and the romaine cups are crisp and chilled.',
      'MAKE AHEAD': 'Yes. The sauce and chopped vegetables can be prepped up to 1 day in advance.',
      STORAGE: 'Store leftover filling and lettuce leaves separately in airtight containers in the refrigerator for up to 3 days.',
      FREEZER: 'Freeze cooked filling for up to 2 months. Thaw overnight in the refrigerator.',
      REHEAT: 'Reheat filling in a skillet over medium heat with a splash of water for 2–3 mins until hot.'
    },
    tags: ['Restaurant inspired',
      'main dishes',
      'appetizers',
      'chicken',
      'american chinese',
      'P.F. Chang’s',
      'Chicken Lettuce Wraps',
      'low carbs',
      'Lettuce Wraps',
      'Stir Fry',
      'copycat recipes'
    ],
    mainIngredients: [
      'Ground Chicken',
      'shiitake mushrooms',
      'water chestnuts',
      'oyster sauce',
      'light soy sauce',
      'molasses',
      'romaine lettuce'
    ],
    usualsCategory: ''
  },
  {
    slug: 'japanese-tahini-chicken-salad-banbanji',
    title: 'Japanese Tahini Chicken Salad (Easy Banbanji)',
    seoTitle: 'Japanese Tahini Chicken Salad (Banbanji)',
    source: 'Memory',
    dish: 'Banbanji (Japanese-style Bang Bang Chicken) / 棒棒鶏',
    cuisine: 'Japanese',
    cuisineSecondary: 'Chinese',
    course: 'Salads',
    courseDisplay: 'Salads, Sides',
    categories: ['Salads', 'Sides'],
    dateAdded: '2026-12-06',
    timeStamp: '9:32 PM',
    description: 'Japanese-style Bang Bang Chicken (Banbanji) with tender chicken breast, crisp cucumber and creamy, nutty tahini sesame sauce.',
    heroImage: 'images/recipes/japanese-tahini-chicken-salad-banbanji/hero.jpg',
    heroImageAlt: 'Banbanji chicken salad, shredded chicken over cucumber matchsticks with sesame sauce, on a blue fish-shaped plate with chopsticks',
    recipeImage: 'images/recipes/japanese-tahini-chicken-salad-banbanji/recipe.jpg',
    recipeImageAlt: 'Overhead view of Japanese tahini chicken salad on a blue fish-shaped plate, with chopsticks on a rest',
    usCupFractions: true,
    stepQuantityConversion: true,
    story: `When I lived in Japan, I sometimes worked night shifts. After a long shift, I’d be hungry on my way home in the morning, but I wanted something light, high-protein, and refreshing, and I was usually too tired to cook.

So I often stopped at 7-Eleven, one of Japan’s iconic convenience stores (Convenience stores in Japan are amazing: they’re open 24/7 and seem to have everything). One of my all-time go-to options was **Japanese Banbanji**: tender shredded chicken with crisp cucumber and a rich, creamy sesame sauce.

It’s pronounced *ban-ban-jee*. And if you’re familiar with North American “Bang Bang Chicken,” you might be surprised: they’re quite different dishes. The version commonly found in North America is often crispy fried chicken coated in a sweet-and-spicy mayo-based sauce. Japanese-style **banbanji**, on the other hand, is a cold or room-temperature chicken salad made with juicy steamed or poached chicken breast, fresh vegetables, and a savoury roasted sesame dressing.

Japanese banbanji has its roots in Sichuan-style bang bang chicken (*Bang Bang Ji*) from China. The name refers to the traditional method of using a wooden stick to tenderize and shred the cooked chicken. While Sichuan versions are known for their bold, numbing chili heat, the Japanese adaptation is often milder, with a creamy sesame-based sauce.

Last week, I picked up some chicken breast because it was on sale. As I wondered what to make with it, I remembered the banbanji I used to grab after night shifts in Japan.

Traditional Japanese-style sesame sauce often uses *neri goma* (Japanese roasted sesame paste). I use tahini instead because it’s easier to find in Toronto. Both are sesame pastes, but their flavour and texture can vary depending on how the sesame seeds are processed and roasted. Some tahini has a more pronounced, slightly bitter or earthy flavour, so taste yours before using it. In a savoury sauce, that flavour usually blends in with the other ingredients.

In the ingredient notes below, I’ve also included my gentle residual-heat poaching method (plus a simple brine tip) to help your chicken breast stay ultra-moist and tender, never dry.

So, this is my take on **Japanese-style Bang Bang Chicken (Banbanji)**, a light, sesame-rich chicken salad I remember from Japan, that makes a healthy meal or meal-prep side.`,
    ingredientFile: [
      {
        name: 'CHICKEN BREAST',
        tag: 'THE TENDER HERO',
        details: [
          [
            'WHY HERE',
            'Lean, high-protein, and tender, chicken breast works especially well in this light Japanese-style chicken salad.'
          ],
          ['BEST CHOICE', 'Boneless, skinless chicken breast.'],
          [
            'SUBSTITUTE',
            'Chicken tenderloins or boneless, skinless chicken thighs. Thighs will be a little richer and juicier.'
          ],
          [
            'STORAGE',
            'For extra-moist chicken, soak it in a simple salt-and-sugar brine (4% salt and 2% sugar by weight of the water) before cooking. You can also freeze the raw chicken directly in the brine for easy meal prep.'
          ]
        ]
      },
      {
        name: 'TAHINI',
        tag: 'THE SESAME BASE',
        details: [
          ['FLAVOUR', 'Nutty, rich and slightly earthy, with a smooth sesame flavour.'],
          [
            'WHY HERE',
            'An easy-to-find substitute for Japanese neri goma (sesame paste), helping create a creamy sesame sauce that’s close to the flavour of traditional Japanese Banbanji.'
          ],
          [
            'BEST CHOICE',
            'Choose a smooth, unsweetened tahini made from hulled white sesame seeds. Look for a mild, less bitter flavour.'
          ],
          [
            'SUBSTITUTE',
            'Japanese neri goma or Chinese sesame paste. Unsweetened peanut butter can also work, but it will change the signature sesame flavour.'
          ],
          [
            'STORAGE',
            'Refrigerate after opening. Tahini may become thicker and firmer in the fridge, so let it sit at room temperature briefly before using. Stir well if the oil has separated.'
          ]
        ]
      },
      {
        name: 'RICE VINEGAR',
        tag: 'THE FLAVOUR BALANCER',
        details: [
          ['FLAVOUR', 'Clean, mild acidity.'],
          ['WHY HERE', 'Balances the richness of the tahini and brightens the sesame sauce.'],
          [
            'BEST CHOICE',
            'Use plain, unseasoned rice vinegar rather than seasoned rice vinegar, which often contains added sugar and salt.'
          ],
          [
            'SUBSTITUTE',
            'White vinegar or apple cider vinegar can work. Start with slightly less, then adjust to taste.'
          ]
        ]
      },
      {
        name: 'CHILI OIL',
        tag: 'THE HEAT',
        details: [
          ['FLAVOUR', 'A warm, savoury heat with a hint of toasted chili.'],
          ['WHY HERE', 'Adds a gentle kick and balances the richness of the sesame sauce.'],
          ['BEST CHOICE', 'Japanese rayu (ラー油), chili-infused sesame oil.'],
          [
            'SUBSTITUTE',
            'Sichuan chili oil. Or chili crisp, which adds both heat and texture, so the finished sauce will be slightly different.'
          ]
        ]
      },
      {
        name: 'SESAME OIL',
        tag: 'THE SECOND SESAME BASE',
        details: [
          ['FLAVOUR', 'Rich, toasted and deeply nutty.'],
          ['WHY HERE', 'Boosts the sesame flavour and adds another layer of aroma to the sauce.'],
          [
            'BEST CHOICE',
            'KADOYA 100% Pure Roasted Sesame Oil, for its stronger aroma and deeper flavour.'
          ],
          [
            'SUBSTITUTE',
            'A little extra tahini if you are out, although it won’t provide quite the same toasted aroma.'
          ]
        ]
      },
      {
        name: 'CUCUMBER',
        tag: 'THE FRESH CRUNCH',
        details: [
          ['WHY HERE', 'Provides freshness and crunch to balance the rich sesame sauce.'],
          [
            'BEST CHOICE',
            'English cucumber, Japanese cucumber (kyuri) or Persian cucumber (thin-skinned and seedless).'
          ],
          [
            'SUBSTITUTE',
            'Julienne iceberg lettuce, shredded cabbage, or other crispy vegetables you like.'
          ]
        ]
      },
      {
        name: 'CHILI CRISP',
        tag: 'THE FINISHING TOUCH',
        details: [
          ['FLAVOUR', 'Savoury, crunchy, umami-rich and mildly spicy.'],
          ['WHY HERE', 'Adds heat, texture, colour, and a toasted chili flavour as a garnish.'],
          [
            'BEST CHOICE',
            'Lao Gan Ma Crispy Chili in Oil for maximum crunch and umami without overwhelming heat.'
          ],
          [
            'SUBSTITUTE',
            'Japanese rayu for a simpler chili finish, or another crispy chili oil of your choice.'
          ]
        ]
      }
    ],
    ingredients: [
      { amount: 454, unit: 'g', imperialAmount: 1, imperialUnit: 'lb', item: 'Chicken breast, poached' },
      { amount: 2, unit: 'L', imperialAmount: 8, imperialUnit: 'cup', item: 'Water' },
      { amount: 12, unit: 'g', imperialAmount: 2, imperialUnit: 'tsp', item: 'Salt' },
      { group: 'BANBANJI SAUCE' },
      { amount: 60, unit: 'g', imperialAmount: 1/4, imperialUnit: 'cup', item: 'Tahini' },
      { amount: 30, unit: 'ml', imperialAmount: 2, imperialUnit: 'tbsp', item: 'Soy sauce' },
      { amount: 30, unit: 'ml', imperialAmount: 2, imperialUnit: 'tbsp', item: 'Rice vinegar' },
      { amount: 12.5, unit: 'g', imperialAmount: 1, imperialUnit: 'tbsp', item: 'Granulated sugar' },
      { amount: 5, unit: 'g', imperialAmount: 1, imperialUnit: 'clove', item: 'Garlic, grated' },
      { amount: 5, unit: 'g', imperialAmount: 1, imperialUnit: 'tsp', item: 'Fresh ginger, grated' },
      { amount: 5, unit: 'ml', imperialAmount: 1, imperialUnit: 'tsp', item: 'Chili oil' },
      { amount: 5, unit: 'ml', imperialAmount: 1, imperialUnit: 'tsp', item: 'Sesame oil' },
      { item: 'Chicken poaching liquid, to adjust' },
      { group: 'TO SERVE' },
      { amount: 1/2, unit: '', imperialAmount: 1/2, imperialUnit: '', item: 'Cucumber, thinly sliced' },
      { item: 'Chili crisp, for garnishing' },
      { item: 'Sesame seeds, for garnishing' }
    ],
    stats: { prep: '15 mins', cook: '30 mins', total: '45 mins', serves: '2-3', quiet: '⭐⭐⭐⭐' },
    steps: [
      {
        number: '01',
        title: 'POACH THE CHICKEN',
        clock: '9:32 PM',
        paragraphs: [
          'Take {{qty:Chicken breast, poached}} chicken breast out of the fridge before cooking so it cooks evenly.',
          'Add water and salt to a large pot and bring to a boil. Add the chicken so that it is fully submerged.',
          'Once the water starts boiling again, turn off the heat completely. Cover with a lid and leave the chicken in the hot water for about 30 mins, without opening the lid.',
          'Check that the thickest part of the chicken reaches an internal temperature of 74°C / 165°F. If it hasn’t, continue cooking until it reaches that temperature.',
          'Let the chicken cool in the poaching liquid to help keep it moist. Reserve some of the liquid for the sesame sauce.'
        ],
        stepNote: '★ The chicken should be fully submerged in the water!',
        stepImages: [
          'images/recipes/japanese-tahini-chicken-salad-banbanji/step-01-01.jpg',
          'images/recipes/japanese-tahini-chicken-salad-banbanji/step-01-02.jpg'
        ],
        stepImageAlts: [
          'Placing raw chicken breast into a pot of salted boiling water for poaching',
          'Poached chicken breast resting and cooling in poaching liquid to stay juicy.'
        ]
      },
      {
        number: '02',
        title: 'WHISK THE BANBANJI SAUCE',
        clock: '9:38 PM',
        paragraphs: [
          'In a bowl, whisk together {{qty:Banbanji Sauce::Tahini}} tahini, {{qty:Banbanji Sauce::Soy sauce}} soy sauce, {{qty:Banbanji Sauce::Rice vinegar}} rice vinegar, {{qty:Banbanji Sauce::Granulated sugar}} sugar, {{qty:Banbanji Sauce::Garlic, grated}} garlic, {{qty:Banbanji Sauce::Fresh ginger, grated}} ginger, {{qty:Banbanji Sauce::Chili oil}} chili oil and {{qty:Banbanji Sauce::Sesame oil}} sesame oil until smooth.',
          'Taste and adjust the salt if needed.'
        ],
        stepNote: '**Midnight Fix:** If the sauce is too thick, gradually add a little chicken poaching liquid until it reaches a creamy, pourable consistency.',
        stepImages: [
          'images/recipes/japanese-tahini-chicken-salad-banbanji/step-02-01.jpg',
          'images/recipes/japanese-tahini-chicken-salad-banbanji/step-02-02.jpg'
        ],
        stepImageAlts: [
          'Tahini, soy sauce, rice vinegar, ginger, garlic, and sesame oil in a mixing bowl.',
          'Whisking creamy Japanese tahini sesame dressing until smooth and glossy.'
        ]
      },
      {
        number: '03',
        title: 'PREPARE THE CUCUMBER & SHRED THE CHICKEN',
        clock: '10:02 PM',
        paragraphs: [
          'Thinly slice the cucumber.',
          'Once the chicken is cool enough to handle, shred it by hand along the grain into long, thin strips. This gives the chicken its characteristic Banbanji texture and helps the sesame sauce cling to it.'
        ],
        stepImages: [
          'images/recipes/japanese-tahini-chicken-salad-banbanji/step-03-01.jpg',
          'images/recipes/japanese-tahini-chicken-salad-banbanji/step-03-02.jpg'
        ],
        stepImageAlts: [
          'Thinly slicing fresh English cucumber on a cutting board for Banbanji salad.',
          'Hand-shredding tender poached chicken breast along the grain into thin strips.'
        ]
      },
      {
        number: '04',
        title: 'ASSEMBLE AND GARNISH',
        clock: '10:06 PM',
        paragraphs: [
          'Arrange the sliced cucumber on a serving plate and top with the shredded chicken.',
          'Spoon the Banbanji sauce generously over the chicken. Finish with chili crisp and toasted sesame seeds.'
        ],
        stepImages: ['images/recipes/japanese-tahini-chicken-salad-banbanji/step-04-01.jpg'],
        stepImageAlts: [
          'Japanese Tahini Chicken Salad (Banbanji) topped with sesame sauce, chili crisp, and sesame seeds'
        ]
      }
    ],
    notes: [
      [
        'Keep the Chicken Moist',
        'Take the chicken out of the fridge shortly before cooking.\n\nUsing plenty of water is important. It helps maintain the temperature when the chicken is added and keeps enough heat in the pot for gentle residual-heat cooking. Make sure the chicken is fully submerged.\n\nI know you’ll be tempted to lift the lid and check, but be patient! Keep the lid on so the heat stays trapped inside.\n\nLet the chicken cool in the poaching liquid rather than removing it immediately. This helps keep the meat moist and tender.'
      ]
    ],
    finePrint: {
      'BEST EATEN': 'Tonight. Freshly assembled on the same day while the cucumber is crisp.',
      'MAKE AHEAD': 'Yes. Poach the chicken and whisk the tahini sesame dressing up to 3 days in advance. Slice the cucumber just before serving.',
      STORAGE: 'Store the chicken and sesame sauce separately in airtight containers in the fridge for up to 3–4 days. Keep the chicken with a little poaching liquid to help it stay moist.',
      FREEZER: 'Cooked chicken and the sauce can be frozen separately for up to 2 months. Thaw overnight in the refrigerator before using.',
      REHEAT: 'This salad is best served cold or at room temperature. If you prefer warm chicken, gently reheat it with a little poaching liquid.'
    },
    tags: ['Japanese Banbanji', 'Japanese Bang Bang Chicken', 'Sesame Chicken Salad', 'Tahini Dressing', 'Chicken Breast Salad', 'Japanese Chicken Salad', 'Easy Chicken Recipe'],
    mainIngredients: ['Chicken Breast', 'Cucumber', 'Tahini', 'Soy Sauce', 'Rice Vinegar', 'Sesame Oil', 'Ginger', 'Garlic', 'Chili Oil', 'Sesame Seeds'],
    usualsCategory: ''
  },

{
  slug: 'homemade-caesar-dressing',
  title: 'Homemade Caesar Dressing (TOO GOOD!)',
  cuisine: 'American',
  course: 'Salads',
  courseDisplay: 'Salads',
  categories: ['Salads'],
  dish: 'Caesar Dressing',
  dateAdded: '2026-12-08',
  timeStamp: '11:21 PM',

  isUsuals: true,
  usualsCategory: 'SAUCES & DRESSINGS',

  description: 'A creamy, garlicky homemade Caesar dressing with mayonnaise, Parmesan, anchovy paste, and lemon. Ready in 10 minutes and full of flavour.',

  usualIntro: `Do You Actually Like Caesar Salad?

I wasn’t always a fan of Caesar salad. To me, it tasted like someone had dumped a whole lot of mayo over some green lettuce.

That is, until I tried homemade Caesar dressing.

A few years ago, when I was in college, we had food labs where we experimented with different recipes. One of them was Caesar Salad Supreme.

I think it was my first time trying homemade Caesar dressing, and it was SO good. I absolutely devoured it. Honestly, I was almost tempted to steal the salad off my classmate’s plate.

It didn’t taste like plain mayo at all. It was rich, savoury, garlicky, slightly citrusy, and just so well balanced.

Ever since then, I’ve never bought bottled Caesar dressing. I always make my own.

Salad is usually considered a healthy choice because you’re eating lots of vegetables. But I’m not sure that applies here when the dressing is this good. You might end up enjoying the dressing more than the vegetables!

Perfect for Caesar salads, sandwiches, wraps, or whenever you want something creamy and full of flavour.

Here’s my advice: try this recipe if you want to eat the dressing, not the vegetables.`,

  heroImage: 'images/recipes/homemade-caesar-dressing/hero.jpg',
    heroImageAlt: 'Spoonful of creamy homemade Caesar dressing lifting from a blue scalloped bowl, with romaine leaves behind',
  recipeImage: 'images/recipes/homemade-caesar-dressing/recipe.jpg',
    recipeImageAlt: 'Romaine salad tossed with creamy Caesar dressing and croutons in a glass bowl, with the dressing in a blue bowl beside it',

  usCupFractions: true,
  stepQuantityConversion: true,

  ingredientFile: [
    {
      name: 'MAYONNAISE',
      tag: 'THE CREAMY BASE',
      details: [
        ['FLAVOUR', 'Creamy, rich, and mildly tangy.'],
        [
          'WHY HERE',
          'Forms the base of the dressing, bringing everything together into a smooth and creamy consistency.'
        ],
        [
          'BEST CHOICE',
          'Use a plain, unflavoured mayonnaise.'
        ],
        [
          'MIDNIGHT FIX',
          'Japanese mayonnaise, such as Kewpie, is usually richer and more savoury than many North American brands. You may want to adjust the other ingredients to taste.'
        ]
      ]
    },
    {
      name: 'PARMESAN CHEESE',
      tag: 'THE SAVOURY POWERHOUSE',
      details: [
        [
          'FLAVOUR',
          'Salty, nutty, savoury, and deeply umami.'
        ],
        [
          'WHY HERE',
          'Adds the classic savoury character that makes Caesar dressing so distinctive.'
        ],
        [
          'MIDNIGHT FIX',
          'If you like extra Parmesan on your salad, keep the dressing slightly lighter on the cheese.'
        ]
      ]
    },
    {
      name: 'GARLIC',
      tag: 'THE FLAVOUR BUILDER',
      details: [
        [
          'FLAVOUR',
          'Pungent, aromatic, and savoury.'
        ],
        [
          'WHY HERE',
          'Gives the dressing its characteristic garlicky kick and balances the richness of the mayonnaise and Parmesan.'
        ],
        [
          'SUBSTITUTE',
          'Use ¼ tsp garlic powder in place of 2 garlic cloves. The flavour will be milder and less sharp.'
        ],
        [
          'MIDNIGHT FIX',
          'If the raw garlic flavour is too strong, gently heat the grated garlic with a little water in the microwave or sauté it briefly in a pan. This will mellow its sharpness.'
        ]
      ]
    },
    {
      name: 'ANCHOVY PASTE',
      tag: 'THE UMAMI BOOSTER',
      details: [
        [
          'FLAVOUR',
          'Salty, savoury, and intensely umami.'
        ],
        [
          'WHY HERE',
          'Adds that deep, savoury flavour that makes Caesar dressing taste like Caesar dressing. You don’t need much to make a difference.'
        ],
        [
          'BEST CHOICE',
          'Anchovy paste is easy to mix into the dressing and distributes its flavour evenly.'
        ],
        [
          'SUBSTITUTE',
          'Use 2 small anchovy fillets in place of 1 tsp anchovy paste. Finely chop or mash the fillets into a paste before mixing.'
        ]
      ]
    },
    {
      name: 'OLIVE OIL',
      tag: 'THE FINISHING TOUCH',
      details: [
        [
          'FLAVOUR',
          'Fruity, smooth, and slightly peppery.'
        ],
        [
          'WHY HERE',
          'Adds a subtle olive oil aroma and rounds out the flavour without making the dressing too oily.'
        ]
      ]
    },
    {
      name: 'LEMON JUICE',
      tag: 'THE BRIGHTNESS',
      details: [
        [
          'FLAVOUR',
          'Fresh, sharp, and citrusy.'
        ],
        [
          'WHY HERE',
          'Cuts through the richness of the mayonnaise and Parmesan, giving the dressing a refreshing citrusy finish.'
        ],
        [
          'BEST CHOICE',
          'Freshly squeezed lemon juice gives the dressing a brighter flavour.'
        ],
        [
          'SUBSTITUTE',
          'Bottled lemon juice, lime juice, or a little vinegar can be used instead. The flavour will be slightly different.'
        ]
      ]
    },
    {
      name: 'DIJON MUSTARD',
      tag: 'THE FLAVOUR BALANCER',
      details: [
        [
          'FLAVOUR',
          'Tangy, sharp, and mildly spicy.'
        ],
        [
          'WHY HERE',
          'Adds a little sharpness and helps balance the creamy and savoury ingredients.'
        ]
      ]
    },
    {
      name: 'WORCESTERSHIRE SAUCE',
      tag: 'THE SECRET DEPTH',
      details: [
        
          ['WHY HERE','Adds another layer of savoury, tangy flavour that complements the anchovy and Parmesan.'],
          ['SUBSTITUTE','Use the same amount of tonkatsu sauce or A.1. steak sauce. Alternatively, use half the amount of extra soy sauce with a pinch of sugar.']
               ]
    },
    {
      name: 'SOY SAUCE',
      tag: 'THE LITTLE ASIAN SECRET',
      details: [
        [
          'FLAVOUR',
          'Salty, savoury, and umami-rich.'
        ],
        [
          'WHY HERE',
          'Just a touch adds extra savoury depth without making the dressing taste like soy sauce.'
        ]
      ]
    }
  ],

  ingredients: [
    { amount: 160, unit: 'g', imperialAmount: 2/3, imperialUnit: 'cup', item: 'Mayonnaise' },
    { amount: 35, unit: 'g', imperialAmount: 1/3, imperialUnit: 'cup', item: 'Parmesan cheese, grated' },
    { amount: 6, unit: 'g', imperialAmount: 2, imperialUnit: 'cloves', item: 'Garlic, grated' },
    { amount: 5, unit: 'g', imperialAmount: 1, imperialUnit: 'tsp', item: 'Anchovy paste' },
    { amount: 10, unit: 'ml', imperialAmount: 2, imperialUnit: 'tsp', item: 'Olive oil' },
    { amount: 15, unit: 'ml', imperialAmount: 1, imperialUnit: 'tbsp', item: 'Lemon juice' },
    { amount: 5, unit: 'ml', imperialAmount: 1, imperialUnit: 'tsp', item: 'Worcestershire sauce' },
    { amount: 5, unit: 'g', imperialAmount: 1, imperialUnit: 'tsp', item: 'Dijon mustard' },
    { amount: 2.5, unit: 'ml', imperialAmount: 1/2, imperialUnit: 'tsp', item: 'Soy sauce' },
    { amount: 1, unit: 'g', imperialAmount: 1/2, imperialUnit: 'tsp', item: 'Black pepper, to taste' }
  ],

  stats: {
    prep: '10 mins',
    chill: '30 mins (optional)',
    total: '10 mins',
    serves: 'About 1 cup',
    quiet: '⭐⭐⭐⭐⭐'
  },

  steps: [
    {
      number: '01',
      title: 'MIX EVERYTHING!',
      clock: '',
      paragraphs: [
        'Finely grate {{qty:Garlic, grated}} garlic cloves.',
        'Add {{qty:Mayonnaise}} mayonnaise, {{qty:Garlic, grated}} garlic, {{qty:Anchovy paste}} anchovy paste, {{qty:Olive oil}} olive oil, {{qty:Lemon juice}} lemon juice, {{qty:Worcestershire sauce}} Worcestershire sauce, {{qty:Dijon mustard}} Dijon mustard, and {{qty:Soy sauce}} soy sauce to a mixing bowl.',
        'Add {{qty:Parmesan cheese, grated}} Parmesan cheese and mix everything together until smooth and well combined.',
        'Season with {{qty:Black pepper, to taste}} ground black pepper to taste.'
      ],
      stepNote: '**Midnight Tip:** For better control over the texture, mix the mayonnaise and liquid ingredients first. Add the Parmesan afterward so you can check the consistency and adjust it as needed.',
      stepImages: [
        'images/recipes/homemade-caesar-dressing/step-01-01.jpg',
        'images/recipes/homemade-caesar-dressing/step-01-02.jpg',
        'images/recipes/homemade-caesar-dressing/step-01-03.jpg',
        'images/recipes/homemade-caesar-dressing/step-01-04.jpg'
      ],
      stepImageAlts: [
        'Preparing the Caesar dressing ingredients',
        'Mixing the mayonnaise, garlic, lemon juice, anchovy paste, olive oil, Worcestershire sauce, Dijon mustard, and soy sauce',
        'Adding finely grated Parmesan cheese',
        'Whisking the dressing until smooth and well combined'
      ]
    },
    {
      number: '02',
      title: 'SEASON & CHILL',
      clock: '',
      paragraphs: [
        'Taste the dressing and adjust the seasoning to your liking.',
        '**For a richer dressing:** Add {{fixed:5g}} / {{fixed:1 tbsp}} of the Parmesan.',
        '**For more tang:** Add {{fixed:5 ml}} / {{fixed:1 tsp}} of the lemon juice.',
        '**For more umami:** Add a little more anchovy paste.',
        '**For a thinner consistency:** Add water, {{fixed:1 tsp}} at a time, until you reach your preferred texture.',
        'Cover and refrigerate for 30 mins to allow the flavours to come together.',
        'Stir before serving.'
      ],
      stepImages: [
        'images/recipes/homemade-caesar-dressing/step-02-01.jpg'
      ],
      stepImageAlts: [
        'Rich, savoury, and garlicky homemade Caesar dressing'
      ]
    }
  ],

  notes: [
  ],

  finePrint: {
    'BEST EATEN': 'Tonight. Chilled, after the flavours have had time to come together.',
    'MAKE AHEAD': 'Yes. Prepare ahead and refrigerate before serving.',
    'STORAGE': 'Keep the dressing covered in an airtight container in the refrigerator for up to 5 days.',
    'FREEZER': 'Not recommended.',
    'REHEAT': 'Not applicable. Serve chilled.'
  },

  tags: ['The Usuals',
    'Sauces & Dressings',
    'Caesar Dressing',
    'Homemade Dressing',
    'Mayonnaise',
    'Parmesan',
    'Anchovy'
  ],

  mainIngredients: [
    'Mayonnaise',
    'Garlic',
    'Lemon Juice',
    'Parmesan Cheese',
    'Anchovy Paste'
  ]
},
{
    slug: 'chess-pie',
    title: 'Chess Pie (Made from What You Have)',
    seoTitle: 'Chess Pie with Everyday Kitchen Staples',
    source: 'Internet Find',
    dish: 'Chess Pie',
    cuisine: 'American',
    course: 'Baking',
    courseDisplay: 'Baking, Desserts',
    categories: ['Baking', 'Desserts'],
    dateAdded: '2026-12-13',
    timeStamp: '10:28 PM',
    description: 'A classic Southern American pie made with everyday kitchen staples. This simple custard-style pie is easy to adapt with ingredients you already have at home.',
    heroImage: 'images/recipes/chess-pie/hero.jpg',
    heroImageAlt: 'Slice of chess pie with a caramelized golden top and a custard filling on a white plate, with the whole pie behind it',
    recipeImage: 'images/recipes/chess-pie/recipe.jpg',
    recipeImageAlt: 'Whole chess pie with a slice cut out and another slice on a plate beside it, on a kitchen towel',
    usesUsual: 'building-block-pie-crust',
    usCupFractions: true,
    stepQuantityConversion: true,
    story: `Have you ever heard of a desperation pie?


I came across the term online for the first time and found the idea really interesting. Desperation pies are a family of American pies associated with times when money and ingredients were scarce. During the Great Depression, home bakers found ways to make something sweet and comforting with whatever they already had in their kitchens. I love the thought that even during difficult times, people still found joy in baking at home.


Chess Pie is one of the pies often associated with this tradition.


At its simplest, Chess Pie is a baked custard pie made with everyday ingredients. Most recipes start with eggs, sugar, and butter, with milk and a little flour added in many versions. Some recipes also use cornmeal or cornstarch. There are plenty of variations, too, including lemon, chocolate, and coconut Chess Pie.


But where did the name Chess Pie come from?


There are several theories. One of my favourites is that it came from the Southern expression "It’s jes' pie!" — meaning, quite simply, "It’s just pie!" Over time, the phrase supposedly evolved into "Chess Pie." Nobody knows for certain, but I like this little story.


For this recipe, I wanted to make a Chess Pie using ingredients I normally keep in my kitchen.


I almost always have eggs and milk, but cornmeal isn’t something I regularly use. So why buy a whole bag just for one pie? If you don’t have lemon on hand, a little vinegar can provide a similar touch of acidity. And if you usually reach for brown sugar rather than white sugar, you can experiment with that swap, too.


The idea isn’t to follow a recipe so strictly that you have to make a special trip to the grocery store. It’s about making something delicious with what you already know and love.


The most important ingredient is your own familiar kitchen staples.


I’d love to see your version of Kitchen Staples Chess Pie. Use what you have, make it your own, and share your pie with us!


This pie is made from what you have☆彡`,
    ingredientFile: [
      {
        name: 'GRANULATED SUGAR',
        tag: 'THE PAWN OF SWEETNESS',
        details: [
          ['FLAVOUR', 'Provides clean sweetness.'],
          [
            'WHY HERE',
            'Sweetens the filling and contributes to the thin browned surface characteristic of many Chess Pies.'
          ],
          [
            'SUBSTITUTE',
            'Use the sweetener you already have at home and make this pie your own!\n★Brown sugar: Adds a mild molasses flavour and may create a deeper colour and slightly different texture.\n★Honey: Adds floral notes and a distinct sweetness. Since honey is liquid, it can affect the filling’s moisture and texture.\n★Maple syrup: Adds a warm maple flavour. Like honey, it adds liquid, so the filling may need adjustments to maintain its consistency.\nGranulated sugar is the most straightforward choice for this recipe, but don’t be afraid to experiment with your favourite sweetener. The flavour and texture may vary.'
          ]
        ]
      },
      {
        name: 'UNSALTED BUTTER',
        tag: 'THE QUEEN’S RICHNESS',
        details: [
          [
            'FLAVOUR',
            'Adds a rich, creamy, buttery flavour that gives the filling its characteristic richness.'
          ],
          [
            'WHY HERE',
            'Butter is an essential part of the filling, adding richness and helping create a tender, moist custard texture.'
          ],
          [
            'BEST CHOICE',
            'Unsalted butter, melted and cooled to room temperature before adding. Always let the butter cool completely before mixing it with the eggs. I once added the butter while it was still hot, and it partially cooked the eggs. A reminder from my first kitchen test: never skip this cooling step.'
          ],
          ['SUBSTITUTE', 'Salted butter can be used; simply reduce or omit the added salt.']
        ]
      },
      {
        name: 'EGGS',
        tag: 'THE ROOK OF STRUCTURE',
        details: [
          ['FLAVOUR', 'Give the filling a mild, rich egg flavour.'],
          [
            'WHY HERE',
            'Whole eggs provide the structure that allows the filling to set into a baked custard. They also contribute to the characteristic texture of Chess Pie. Preferably at room temperature for easier mixing.'
          ]
        ]
      },
      {
        name: 'WHOLE MILK',
        tag: 'THE SOFTENING GAMBIT',
        details: [
          ['FLAVOUR', 'Adds a mild, creamy dairy flavour without making the filling too heavy.'],
          [
            'WHY HERE',
            'Milk softens the egg-rich filling, creating a gentler custard texture and balancing the richness of the butter.'
          ],
          ['BEST CHOICE', 'Whole milk (3.25% milk) for a creamy, balanced result.'],
          [
            'SUBSTITUTE',
            '2% milk can be used for a slightly lighter filling (you probably won’t notice). Unsweetened plant-based milk may work, but the flavour and texture will differ.'
          ]
        ]
      },
      {
        name: 'ALL-PURPOSE FLOUR',
        tag: 'THE UNSUNG ANCHOR',
        details: [
          [
            'WHY HERE',
            'A small amount helps stabilize the custard and gives the filling a little more body as it bakes.'
          ],
          ['BEST CHOICE', 'Regular all-purpose flour.'],
          [
            'SUBSTITUTE',
            'A gluten-free flour blend can be used. Cornstarch is another possible substitute, but it may produce a slightly different custard texture.'
          ]
        ]
      },
      {
        name: 'WHITE VINEGAR',
        tag: 'THE SURPRISE CHECKMATE',
        details: [
          ['FLAVOUR', 'Adds a gentle acidity that balances the sweetness and richness of the filling.'],
          [
            'WHY HERE',
            'A little acidity helps keep the buttery sweetness from tasting too heavy. It is also a practical pantry alternative when fresh lemons aren’t available.'
          ],
          ['BEST CHOICE', 'Regular white vinegar, which has a clean, neutral acidity.'],
          [
            'SUBSTITUTE',
            'Fresh lemon juice can be used in the same amount. Apple cider vinegar is another option.'
          ]
        ]
      }
    ],
    ingredients: [
      {group:'PIE CRUST',usualSlug:'building-block-pie-crust',usualLabel:'Building Block Pie Crust'},
      { group: 'CHESS FILLING' },
      { amount: 184, unit: 'g', imperialAmount: 0.87, imperialUnit: 'cup', item: 'Granulated sugar' },
      { amount: 75, unit: 'g', imperialAmount: 1/3, imperialUnit: 'cup', item: 'Unsalted butter, melted and cooled' },
      { amount: 171, unit: 'g', imperialAmount: 3, imperialUnit: 'large', item: 'Eggs' },
      { amount: 125, unit: 'ml', imperialAmount: 1/2, imperialUnit: 'cup', item: 'Whole milk' },
      { amount: 16, unit: 'g', imperialAmount: 2, imperialUnit: 'tbsp', item: 'All-purpose flour' },
      { amount: 5, unit: 'ml', imperialAmount: 1, imperialUnit: 'tsp', item: 'White vinegar' },
      { amount: 5, unit: 'ml', imperialAmount: 1, imperialUnit: 'tsp', item: 'Vanilla extract' },
      { amount: 1.5, unit: 'g', imperialAmount: 1/4, imperialUnit: 'tsp', item: 'Salt' }
    ],
    stats: { prep: '30 mins', cook: '40 mins', chill: '2 hrs+', total: '3 hrs 10 mins+', serves: '8-10', pan: '9 inch / 23 cm pie', quiet: '⭐⭐⭐⭐☆' },
    steps: [
      {
        number: '01',
        stepImageAlts: ['Pie dough rolled out flat with a wooden rolling pin','Unbaked pie crust pricked with a fork in a glass pie dish', 'Unbaked pie crust fitted into a pie dish with a crimped edge'],
        title: 'MAKE THE CRUST',
        clock: '10:28 PM',
        paragraphs: [
          'Preheat your oven to 175°C / 350°F.',
          'Start with one of our usual recipes — Building Block Pie Crust (OPTION A — NO PRE-BAKING).',
          'Roll out the dough and line a 9 inch / 23 cm pie dish.',
          'Trim and shape the edges as desired.',
          'Refrigerate the prepared crust.'
        ],
        stepNote: '**Midnight Shortcut:** Use a good-quality store-bought pie crust. Tonight is about the filling.',
        stepImages: ['images/recipes/building-block-pie-crust/step-02-04.jpg', 'images/recipes/building-block-pie-crust/step-03-01.jpg']
      },
      {
        number: '02',
        stepImageAlts: ['Sugar and flour in a glass bowl before mixing', 'Three eggs cracked into a well in the sugar and flour mixture', 'Eggs whisked into the dry mixture until smooth and yellow', 'Cooled melted butter and vanilla being whisked into the egg mixture'],
        title: 'MIX THE FILLING',
        clock: '10:43 PM',
        paragraphs: [
          'Melt {{qty:CHESS FILLING::Unsalted butter, melted and cooled}} butter and let it cool completely to room temperature.',


          'In a mixing bowl, combine {{qty:CHESS FILLING::Granulated sugar}} sugar, {{qty:CHESS FILLING::All-purpose flour}} all-purpose flour, and {{qty:CHESS FILLING::Salt}} salt.',
          'Whisk until evenly distributed and no flour lumps remain.',


          'Gradually incorporate {{qty:CHESS FILLING::Eggs}} eggs into the dry ingredients, mixing until smooth.',


          'Slowly add {{qty:CHESS FILLING::Unsalted butter, melted and cooled}} cooled melted butter to the egg mixture, stirring gently until incorporated.',


          'Add {{qty:CHESS FILLING::Whole milk}} milk in several additions, mixing gently between each addition.',


          'Stir in {{qty:CHESS FILLING::White vinegar}} vinegar and {{qty:CHESS FILLING::Vanilla extract}} vanilla extract.',


          'Let it stand briefly and remove any visible surface bubbles.'
        ],
        stepImages: [
          'images/recipes/chess-pie/step-02-01.jpg',
          'images/recipes/chess-pie/step-02-02.jpg',
          'images/recipes/chess-pie/step-02-03.jpg',
          'images/recipes/chess-pie/step-02-04.jpg'
        ]
      },
      {
        number: '03',
        stepImageAlts: ['Smooth, pale yellow chess pie filling in a glass bowl', 'Chess pie filling poured into an unbaked pie crust'],
        title: 'FILL THE PIE & BAKE',
        clock: '10:56 PM',
        paragraphs: [
          'Pour the filling into the chilled, unbaked pie shell.',
          'Bake at 175°C / 350°F for 40–50 mins.',
          'The edges should look set, while the centre should retain a slight wobble.'
        ],
        stepImages: ['images/recipes/chess-pie/step-03-01.jpg', 'images/recipes/chess-pie/step-03-02.jpg']
      },
      {
        number: '04',
        stepImageAlts: ['Baked chess pie with a deep golden, slightly cracked top'],
        title: 'COOL & SET',
        clock: '11:36 PM',
        paragraphs: [
          'Remove the pie from the oven and place it on a wire rack.',
          'Allow it to cool completely for at least 2 hours before slicing.',
          'For a firmer custard texture, refrigerate after cooling.'
        ],
        stepImages: ['images/recipes/chess-pie/step-04-01.jpg']
      }
    ],
   
notes: [
  [
    'WHAT I WAS AIMING FOR',
    'TOP: A thin, delicate, evenly browned surface with the characteristic golden-brown crust of a traditional Chess Pie.\n\nFILLING: Moist, smooth, rich, and custard-like, with a little density.\n\nCRUST: A flaky pastry shell baked together with the filling, without blind baking.\n\nFLAVOUR: Buttery and pleasantly sweet, balanced with a subtle touch of acidity.'
  ],
  [
    'WHY I RETURNED TO THE ORIGINAL RECIPE',
    'My first test gave me the beautiful, evenly browned surface I was hoping for, and the pie tasted good, too.\n\nI later increased the milk to soften the egg flavour and reduced the sugar to make the pie less sweet. Unfortunately, these changes resulted in a filling that puffed up much more than expected, with an uneven, patchy surface instead of the delicate brown layer I wanted.\n\nI realized that preserving the traditional appearance and texture of Chess Pie mattered more to me than reducing the sweetness further or masking the egg flavour. So I decided to return to my original ingredient amounts.\n\nSometimes, the best version is the one you started with.'
  ],
  [
    'LESSONS FROM THE TEST KITCHEN',
    'Every test teaches me something new!\n\nI once added melted butter while it was still hot, and it partially cooked the eggs, leaving little bits of cooked egg in the filling. Always let the melted butter cool completely to room temperature before using it.\n\nIn another test, I added cold milk to the egg and butter mixture. I suspect the temperature difference may have contributed to the butter separating, although I have not confirmed the exact cause.\n\nFor the next attempt, I will bring the eggs and milk to room temperature, let the melted butter cool completely, and incorporate the ingredients gradually.\n\nThese small lessons are part of developing a better recipe. Sometimes, a failed attempt teaches you just as much as a successful one.'
  ]
],
    finePrint: {
      'BEST EATEN': 'Tomorrow, once completely cooled. Serve at room temperature or lightly chilled.',
      'MAKE AHEAD': 'Yes. Prepare the pie a day ahead and refrigerate once cooled.',
      STORAGE: 'Cover and refrigerate for up to 3 days.',
      FREEZER: 'Not recommended.',
      REHEAT: 'Let chilled slices sit at room temperature briefly before serving.'
    },
    tags: [
      'chess pie',
      'Southern desserts',
      'American pie',
      'custard pie',
      'desperation pie',
      'kitchen staples',
      'homemade pie',
      'easy baking',
      'less sweet dessert'
    ],
    mainIngredients: ['eggs', 'granulated sugar', 'unsalted butter', 'milk', 'flour', 'white vinegar'],
    usualsCategory: ''
  },
  {
    slug: 'strawberry-and-arugula-salad',
    title: 'Strawberry and Arugula Salad with Honey Ginger Dressing',
    seoTitle: 'Strawberry Arugula Salad',
    source: 'Family & Tradition',
    cuisine: 'Global',
    course: 'Salads',
    courseDisplay: 'Salads',
    categories: ['Salads'],
    dateAdded: '2026-12-18',
    timeStamp: '12:00 AM',
    description: 'Fresh strawberries, peppery arugula, creamy feta, and crunchy pecans tossed in a homemade honey ginger dressing. A fresh and colorful Christmas salad is here!',
    heroImage: 'images/recipes/strawberry-and-arugula-salad/hero.jpg',
    recipeImage: 'images/recipes/strawberry-and-arugula-salad/recipe.jpg',
    heroImageAlt: 'Strawberry and arugula salad with crumbled feta and chopped pecans on a white plate',
    recipeImageAlt: 'Close-up of strawberry and arugula salad with crumbled feta and chopped pecans',
    usCupFractions: true,
    stepQuantityConversion: true,
    story: `What is the traditional Christmas dessert in your country?

I'm from Japan, and when I think of Christmas, the first thing that comes to mind is strawberry shortcake. A fluffy sponge cake, sweet white whipped cream, and fresh strawberries on top. I think almost everyone in Japan would picture this cake when talking about Christmas, even if not everyone actually eats one every year.

I never really questioned why strawberry shortcake became such a big part of Christmas in Japan. It was just something we grew up with. But recently, I got curious and looked into its history.

One of the companies that helped popularize it was Fujiya, a famous Japanese confectionery company known for its girl mascot, Peko-chan. Fujiya started selling Christmas cakes in 1910 and introduced its Japanese-style shortcake in 1922. Over time, the cake became a Christmas classic.

There is also a cultural connection. In Japan, red and white are traditionally considered lucky colors, often used for celebrations and special occasions. The combination of bright red strawberries and white cream fits this idea perfectly.

Now that Christmas is just around the corner, I keep seeing red, white, and green everywhere!

I'd love to say I'm making a strawberry shortcake tonight, but instead, I'm turning those Christmas colors into something a little different: a fresh strawberry and arugula salad.

Sweet strawberries (red), peppery arugula (green), creamy feta (white), and crunchy pecans (oops, a little brown!), all tossed in a homemade honey ginger dressing! A little Christmas on a plate!`,
    ingredientFile: [
      {
        name: 'FRESH ARUGULA',
        tag: 'THE GRINCH\'S GREENS',
        details: [
          [
            'FLAVOUR',
            'Slightly bitter, peppery taste. It might seem like an unusual match for sweet strawberries, but that\'s exactly why it works. The sweetness of the berries balances the sharpness of the greens.'
          ],
          [
            'SUBSTITUTE',
            'Baby spinach is a great alternative if you prefer something milder. Spring mix also works, although the salad will have a milder, less peppery flavour.'
          ]
        ]
      },
      {
        name: 'FRESH STRAWBERRIES',
        tag: 'SANTA\'S RED BERRIES',
        details: [
          [
            'FLAVOUR',
            'Fresh strawberries bring natural sweetness and a little acidity. They balance the peppery arugula and salty feta.'
          ],
          [
            'BEST CHOICE',
            'Choose bright red strawberries with a natural shine and fresh green leaves! Look for berries that are fragrant and firm but not hard. Fully red berries are usually sweeter than berries with large white or green patches.'
          ],
          [
            'STORAGE',
            'Keep strawberries unwashed until you\'re ready to use them. Store them in the refrigerator in a container lined with paper towels, with enough space to prevent them from getting crushed. Wash and dry them just before making the salad. Excess moisture can make the berries spoil faster and water down the dressing.'
          ]
        ]
      },
      {
        name: 'FETA CHEESE',
        tag: 'SNOWY CHRISTMAS CRUMBLES',
        details: [
          [
            'FLAVOUR',
            'Adds a salty, tangy flavour that balances the sweetness of the strawberries. Its creamy, crumbly texture also makes every bite more interesting.'
          ],
          [
            'BEST CHOICE',
            'If you can, try feta sold in blocks and stored in brine, especially at the cheese counter. It often has a fresher, creamier texture than pre-crumbled packaged feta. Traditional Greek feta is made mainly from sheep\'s milk, sometimes with some goat\'s milk. Cow\'s milk feta-style cheese is also common in Canadian supermarkets and tends to have a milder flavour.'
          ],
          [
            'SUBSTITUTE',
            'Goat cheese is creamier and slightly tangy, with a stronger flavour. Ricotta salata is firmer, milder, and less creamy. Cottage cheese is a milder, higher-protein alternative. Drain off any excess liquid before adding it to the salad.'
          ]
        ]
      },
      {
        name: 'PECANS',
        tag: 'REINDEER\'S CRUNCH',
        details: [
          [
            'FLAVOUR',
            'Naturally buttery, slightly sweet flavour. Their rich nuttiness works especially well with strawberries and feta.'
          ],
          [
            'BEST CHOICE',
            'Lightly toast the pecans in a dry pan over medium-low heat for a few minutes until fragrant. Let them cool before adding them to the salad. Toasting brings out their nutty flavour and gives the salad an extra layer of texture!'
          ],
          [
            'SUBSTITUTE',
            'Walnuts and almonds are both great alternatives. Walnuts have a slightly more bitter flavour, while almonds offer a firmer crunch.'
          ]
        ]
      },
      {
        name: 'RICE VINEGAR',
        tag: 'CHRISTMAS BRIGHTNESS',
        details: [
          [
            'FLAVOUR',
            'Mild, clean acidity with a slightly delicate sweetness. It\'s less sharp than regular white vinegar, making it a good match for fresh strawberries.'
          ],
          [
            'WHY HERE',
            'I wanted a dressing that would brighten the salad without overpowering the natural sweetness of the strawberries. Rice vinegar gives it a gentle acidity while keeping the overall flavour light.'
          ],
          [
            'BEST CHOICE',
            'Use plain, unseasoned rice vinegar. Seasoned rice vinegar already contains sugar and salt, which can change the balance of the dressing.'
          ],
          [
            'SUBSTITUTE',
            'The same amount of lemon juice works and it gives the dressing a fresher, citrusy flavour instead of the mild fermented taste of rice vinegar. White vinegar can also be used, but it has a sharper, more acidic taste. Use 1 tbsp+1 tsp/20 ml white vinegar mixed with 2 tsp/10 ml water for a similar amount of liquid, then taste and adjust.'
          ]
        ]
      },
      {
        name: 'HONEY',
        tag: 'GOLDEN CHRISTMAS SWEETNESS',
        details: [
          ['FLAVOUR', 'Adds a gentle floral sweetness and a little body to the dressing.'],
          [
            'WHY HERE',
            'It softens the acidity of the rice vinegar and balances the bitterness of the arugula without making the dressing too sweet.'
          ],
          [
            'BEST CHOICE',
            'A mild, light-coloured honey works best so it doesn\'t overpower the strawberries.'
          ],
          [
            'SUBSTITUTE',
            'The same amount of maple syrup gives the dressing a warmer, slightly woody sweetness. If using granulated sugar, use approximately 2 tsp/8 g sugar dissolved in 1 tsp/5 ml warm water. The dressing will have a cleaner sweetness and less body than when made with honey.'
          ]
        ]
      },
      {
        name: 'FRESH GINGER',
        tag: 'A LITTLE HOLIDAY SPARK',
        details: [
          ['FLAVOUR', 'Adds a clean, slightly spicy aroma with a refreshing finish.'],
          [
            'WHY HERE',
            'It gives the dressing a little extra character without making it heavy. The gentle warmth of ginger pairs surprisingly well with sweet strawberries and peppery arugula.'
          ],
          [
            'BEST CHOICE',
            'Fresh ginger is my first choice. Peel and finely grate it so it blends easily into the dressing.'
          ],
          [
            'SUBSTITUTE',
            'Ground ginger powder works too Ground ginger works too if you don\'t want to buy fresh ginger just for this salad. Start with ⅛ tsp/about 0.3 g in place of 1 tsp/3 g fresh ginger.'
          ],
          ['STORAGE', 'You can keep fresh ginger in a jar of water in the refrigerator, changing the water regularly. For longer storage, peel and chop or grate the ginger, then freeze it in small portions. You can use it straight from the freezer whenever you need it.']
        ]
      }
    ],
    ingredients: [
      { group: 'HONEY GINGER DRESSING' },
      { amount: 89, unit: 'ml', imperialAmount: 6, imperialUnit: 'tbsp', item: 'Extra virgin olive oil' },
      { amount: 30, unit: 'ml', imperialAmount: 2, imperialUnit: 'tbsp', item: 'Rice vinegar' },
      { amount: 5.18, unit: 'g', imperialAmount: 1, imperialUnit: 'tsp', item: 'Dijon mustard' },
      { amount: 12, unit: 'g', imperialAmount: 2, imperialUnit: 'tsp', item: 'Honey' },
      { amount: 3, unit: 'g', imperialAmount: 1, imperialUnit: 'tsp', item: 'Fresh ginger, grated' },
      { amount: 1.5, unit: 'g', imperialAmount: 0.25, imperialUnit: 'tsp', item: 'Salt' },
      { group: 'STRAWBERRY & ARUGULA SALAD' },
      { amount: 340, unit: 'g', imperialAmount: 2.5, imperialUnit: 'cup', item: 'Fresh strawberries, sliced' },
      { amount: 142, unit: 'g', imperialAmount: 5, imperialUnit: 'cup', item: 'Fresh arugula' },
      { amount: 60, unit: 'g', imperialAmount: 0.333, imperialUnit: 'cup', item: 'Feta cheese, crumbled' },
      { amount: 50, unit: 'g', imperialAmount: 1/2, imperialUnit: 'cup', item: 'Pecans, roasted, chopped' }
    ],
    stats: { prep: '10 mins', total: '10 mins', serves: '4', quiet: '⭐⭐⭐⭐⭐' },
    steps: [
      {
        number: '01',
        title: 'WHISK UP SOME CHRISTMAS MAGIC',
        clock: '12:00 AM',
        paragraphs: [
          'In a small bowl, combine {{qty:Honey Ginger Dressing::Extra virgin olive oil}} olive oil, {{qty:Honey Ginger Dressing::Rice vinegar}} rice vinegar, {{qty:Honey Ginger Dressing::Dijon mustard}} Dijon mustard, {{qty:Honey Ginger Dressing::Honey}} honey, {{qty:Honey Ginger Dressing::Fresh ginger, grated}} freshly grated ginger, and {{qty:Honey Ginger Dressing::Salt}} salt.',
          'Whisk until the dressing is lightly emulsified. Give it a taste and adjust the seasoning if needed.'
        ],
        stepImages: [
          'images/recipes/strawberry-and-arugula-salad/step-01-01.jpg',
          'images/recipes/strawberry-and-arugula-salad/step-01-02.jpg'
        ],
        stepImageAlts: ['Honey ginger dressing ingredients in a small white bowl before whisking', 'Honey ginger dressing being whisked in a small white bowl with a green whisk'],
      },
      {
        number: '02',
        title: 'DECK THE GREENS!',
        clock: '12:05 AM',
        paragraphs: [
          'Arrange {{qty:Strawberry & Arugula Salad::Fresh arugula}} arugula and {{qty:Strawberry & Arugula Salad::Fresh strawberries, sliced}} sliced strawberries on a large serving plate or in a salad bowl.',
          'Scatter {{qty:Strawberry & Arugula Salad::Feta cheese, crumbled}} crumbled feta over the top. Drizzle with the honey ginger dressing, starting with about 3–4 tablespoons and adding more to taste.',
          'Finish with {{qty:Strawberry & Arugula Salad::Pecans, roasted, chopped}} chopped pecans and serve immediately.'
        ],
        stepImages: ['images/recipes/strawberry-and-arugula-salad/step-02-01.jpg'],
        stepImageAlts: ['Arugula, sliced strawberries, crumbled feta and chopped pecans arranged on a white plate']
      }
    ],
    notes: [],
    finePrint: {
      'BEST EATEN': 'Tonight while the arugula stays fresh and crisp, and the strawberries keep their shape and texture!',
      'MAKE AHEAD': 'You can prepare the dressing ahead of time. Keep the washed and thoroughly dried ingredients separate until you\'re ready to serve.',
      STORAGE: 'Store leftover salad dressing in an airtight container in the refrigerator for up to 5 days. Olive oil may become cloudy or solidify when chilled, but don\'t worry ! Let it sit at room temperature for a little while and shake well before using.',
      FREEZER: 'Not suitable.',
      REHEAT: 'No reheating needed! Simply assemble and serve.'
    },
    tags: [
      'Strawberry Salad',
      'Arugula Salad',
      'Christmas Salad',
      'Holiday Salad',
      'Honey Ginger Dressing',
      'Feta Salad',
      'Fresh Strawberry Recipes',
      'Vegetarian Salad',
      'No Cook Recipes',
      'Christmas Recipes',
      'Holiday Staples'
    ],
    mainIngredients: ['Strawberries', 'Arugula', 'Feta Cheese', 'Pecans', 'Olive Oil', 'Rice Vinegar', 'Dijon Mustard', 'Honey', 'Fresh Ginger'],
    usualsCategory: ''
  },
  {
      slug: 'chicken-curry-salad-with-apples',
      title: 'Chicken Curry Salad with Apples',
      source: 'Grocery Store Find',
      cuisine: 'American',
      course: 'Salads',
      courseDisplay: 'Salads',
      categories: ['Salads'],
      dateAdded: '2026-12-28',
      timeStamp: '9:04 PM',
      description: 'Easy Chicken Curry Salad with apples, celery, and homemade curry mayonnaise. A small-batch recipe with tender chicken and a lightly spiced dressing.',
      heroImage: 'images/recipes/chicken-curry-salad-with-apples/hero.jpg',
      recipeImage: 'images/recipes/chicken-curry-salad-with-apples/recipe.jpg',
      usCupFractions: true,
      stepQuantityConversion: true,
      story: `Whenever I walk past the deli counter at a grocery store, I find myself wondering what happens to all the prepared food that doesn’t sell by the end of the day. There always seems to be so much to get through.
  One evening, after work, I stopped by a grocery store near my home and noticed a large container of chicken salad still sitting in the deli section. It looked perfectly good, so I decided to take some home.
  It was delicious, but the portion was much bigger than I needed. I couldn’t finish it all at once (I finished it the next day, don't worry!).
  That’s one of the things I love about cooking at home. You get to decide how much to make. Whether you’re preparing meals for the week or simply making dinner for one, you can make just enough without paying for a larger portion than you’ll actually eat.
  That experience gave me the idea to make different kinds of chicken salad in smaller batches. Once I poach the chicken, all I have to do is change up the vegetables and dressing. I’ve found that I can enjoy the same chicken in so many different ways!
  This is how my chicken salad journey started. These are all easy ways to turn cooked chicken into something delicious, without making more than you need. A little less, just enough!
  Tonight, I’m starting with this Chicken Curry Salad.`,
      ingredientFile: [
        {
          name: 'CHICKEN BREAST',
          tag: '',
          details: [
            ['WHY HERE', 'Lean, high-protein, and tender'],
            ['BEST CHOICE', 'Boneless, skinless chicken breast.'],
            [
              'SUBSTITUTE',
              'Chicken tenderloins or boneless, skinless chicken thighs. Thighs will be a little richer and juicier. pre cooked chicken ( like rostari chicken) is easy substitute if you are short time.'
            ],
            [
              'PREP TIP',
              'For extra-moist chicken, soak it in a simple salt-and-sugar brine (4% salt and 2% sugar by weight of the water) before cooking. You can also freeze the raw chicken directly in the brine for easy meal prep.'
            ]
          ]
        },
        {
          name: 'APPLES, DICED',
          tag: 'CRUNCH COUNTERWEIGHT',
          details: [
            [
              'WHY HERE',
              'Adds a crisp texture and a fresh sweetness that balances the rich curry mayonnaise.'
            ],
            ['BEST CHOICE', 'A crisp, slightly tart apple such as Honeycrisp, Gala, or Granny Smith.'],
            ['SUBSTITUTE', 'Pears or finely diced grapes.\'],'],
            ['PREP TIP', 'Keep the apple skin on for extra colour and texture.\'']
          ]
        },
        {
          name: 'OUR OWN CURRY POWDER',
          tag: 'HOUSE ALCHEMY',
          details: [
            ['Ground coriander', 'The main aromatic spice. Gives the salad a fresh, citrusy character.'],
            ['Ground turmeric', 'Adds golden colour without overpowering the flavour.'],
            ['Garlic powder', 'Adds a savoury depth without the sharpness of raw garlic.'],
            ['Onion powder', 'Adds a mellow sweetness and rounds out the spice blend.'],
            ['Ground ginger', 'Adds warmth and a subtle spicy aroma.'],
            ['Cayenne pepper', 'Adds gentle heat.'],
            ['FLAVOUR', 'Warm, earthy, and gently spicy, with a fresh, citrusy aroma.'],
            ['SUBSTITUTE', 'Store-bought curry powder']
          ]
        },
        {
          name: 'HONEY',
          tag: 'ROUNDING GLOW',
          details: [
            ['WHY HERE', 'Balances the spices and complements the apple.'],
            ['BEST CHOICE', 'A mild liquid honey that blends easily into the mayonnaise.'],
            ['SUBSTITUTE', 'Granulated sugar. Granulated sugar. Start with 1 tsp and adjust to taste.']
          ]
        },
        {
          name: 'LEMON JUICE',
          tag: 'ACID LIFT',
          details: [
            ['WHY HERE', 'Adds acidity to balance the richness of the mayonnaise and brightens the spices.'],
            ['BEST CHOICE', 'Freshly squeezed lemon juice.'],
            ['SUBSTITUTE', 'The same amount of white wine vinegar or distilled white vinegar.']
          ]
        }
      ],
      ingredients: [
        { amount: 227, unit: 'g', imperialAmount: 1/2, imperialUnit: 'lb', item: 'Chicken breast' },
        { amount: 100, unit: 'g', imperialAmount: 2/3, imperialUnit: 'cup', item: 'Apples, diced' },
        { amount: 40, unit: 'g', imperialAmount: 1, imperialUnit: 'stalk', item: 'Celery, diced' },
        { amount: 55, unit: 'g', imperialAmount: 1, imperialUnit: 'small bunch', item: 'Green onion, for garnishing' },
        { group: 'CURRY MAYONNAISE' },
        { amount: 84, unit: 'g', imperialAmount: 1/3, imperialUnit: 'cup', item: 'Mayonnaise' },
        { amount: 7, unit: 'g', imperialAmount: 1, imperialUnit: 'tsp', item: 'Honey' },
        { amount: 10, unit: 'ml', imperialAmount: 2, imperialUnit: 'tsp', item: 'Lemon juice' },
        { amount: 5, unit: 'g', imperialAmount: 1, imperialUnit: 'tsp', item: 'Dijon mustard' },
        { amount: 2, unit: 'g', imperialAmount: 1, imperialUnit: 'tsp', item: 'Ground coriander' },
        { amount: 0.7, unit: 'g', imperialAmount: 1/4, imperialUnit: 'tsp', item: 'Ground turmeric' },
        { amount: 0.5, unit: 'g', imperialAmount: 1/8, imperialUnit: 'tsp', item: 'Garlic powder' },
        { amount: 0.5, unit: 'g', imperialAmount: 1/8, imperialUnit: 'tsp', item: 'Onion powder' },
        { amount: 0.5, unit: 'g', imperialAmount: 1/4, imperialUnit: 'tsp', item: 'Ground ginger' },
        { amount: 0.2, unit: 'g', imperialAmount: 1/8, imperialUnit: 'tsp', item: 'Cayenne pepper' },
        { amount: 1.5, unit: 'g', imperialAmount: 1/4, imperialUnit: 'tsp', item: 'Salt, or more to taste' },
        { amount: 0.5, unit: 'g', imperialAmount: 1/4, imperialUnit: 'tsp', item: 'Black pepper' }
      ],
      stats: { prep: '10 mins', cook: '30 mins', total: '40 mins', serves: '2-3', quiet: '⭐⭐⭐⭐⭐' },
      steps: [
        {
          number: '01',
          title: 'POACH THE CHICKEN',
          clock: '9:04 PM',
          paragraphs: [
            'Fill a large pot with enough water to fully submerge {{qty:Chicken breast}} chicken. Add salt equal to about 0.5% of the weight of the water ({{fixed:1 tsp / 5 g}} per {{fixed:1 L}} of water) and bring to a boil.',
            'Add the chicken to the boiling water, making sure it is fully submerged.',
            'Once the water starts boiling again, turn off the heat completely. Cover with a lid and leave the chicken in the hot water for about 30 mins, without opening the lid.',
            'Check that the thickest part of the chicken reaches an internal temperature of 74°C / 165°F. If it hasn’t, continue cooking until it reaches that temperature.',
            'Remove from the water, cool, and cut into approximately 1–1.5 cm cubes.'
          ],
          stepNote: '★ The chicken should be fully submerged in the water! Cooking time may vary depending on the thickness of the chicken breast.',
          stepImages: [
            'images/recipes/chicken-curry-salad-with-apples/step-01-01.jpg',
            'images/recipes/chicken-curry-salad-with-apples/step-01-02.jpg',
            'images/recipes/chicken-curry-salad-with-apples/step-01-03.jpg',
            'images/recipes/chicken-curry-salad-with-apples/step-01-04.jpg'
          ],
          stepImageAlts: [
            'apples, celery, chicken beast',
            'Raw chicken breast prepared for poaching',
            'Chicken breast submerged in salted water',
            'Poached chicken breast cut into small cubes'
          ]
        },
        {
          number: '02',
          title: 'PREP VEGETABLES',
          clock: '9:34 PM',
          paragraphs: [
            'Cut {{qty:Apples, diced}} apple into approximately 5–7 mm dice.',
            'Finely {{qty:Celery, diced}} dice the celery into approximately 3–4 mm pieces.'
          ],
          stepImages: ['images/recipes/chicken-curry-salad-with-apples/step-02-01.jpg'],
          stepImageAlts: ['Finely diced apples and celery']
        },
        {
          number: '03',
          title: 'MAKE THE CURRY MAYONNAISE',
          clock: '9:39 PM',
          paragraphs: [
            'Combine {{qty:Curry mayonnaise::Mayonnaise}} mayonnaise, {{qty:Curry mayonnaise::Honey}} honey, {{qty:Curry mayonnaise::Lemon juice}} lemon juice, {{qty:Curry mayonnaise::Dijon mustard}} Dijon mustard in a bowl.',
            'Add {{qty:Curry mayonnaise::Ground coriander}} coriander, {{qty:Curry mayonnaise::Ground turmeric}} turmeric, {{qty:Curry mayonnaise::Garlic powder}} garlic powder, {{qty:Curry mayonnaise::Onion powder}} onion powder, {{qty:Curry mayonnaise::Ground ginger}} ginger, {{qty:Curry mayonnaise::Cayenne pepper}} cayenne pepper, and {{qty:Curry mayonnaise::Black pepper}} black pepper.',
            'Mix until smooth and evenly combined.'
          ],
          stepImages: ['images/recipes/chicken-curry-salad-with-apples/step-03-01.jpg'],
          stepImageAlts: ['Homemade curry mayonnaise mixed in a bowl']
        },
        {
          number: '04',
          title: 'PREPARE THE SALAD',
          clock: '9:45 PM',
          paragraphs: [
            'Add the chicken, apple, and celery. Gently fold until evenly coated.',
            'Taste and adjust salt as needed.',
            'Garnish with sliced green onion before serving.'
          ],
          stepImages: [
            'images/recipes/chicken-curry-salad-with-apples/step-04-01.jpg',
            'images/recipes/chicken-curry-salad-with-apples/step-04-02.jpg',
            'images/recipes/chicken-curry-salad-with-apples/step-04-03.jpg'
          ],
          stepImageAlts: [
            'Chicken, apples and celery added to curry mayonnaise',
            'Chicken curry salad gently folded together',
            'Finished chicken curry salad garnished with green onion'
          ]
        }
      ],
      notes: [
        [
          'COOL & REST',
          'Let the chicken cool completely before mixing to prevent excess moisture from diluting the dressing. Refrigerate the salad for about 30 mins before serving to allow the flavours to meld.'
        ]
      ],
      finePrint: {
        'BEST EATEN': 'Tonight and Tomorrow.',
        'MAKE AHEAD': 'Yes.',
        STORAGE: 'Refrigerate leftovers in an airtight container for up to 4 days.',
        FREEZER: 'Cooked chicken can be frozen separately for up to 2 months. Thaw overnight in the refrigerator before using.',
        REHEAT: 'This salad is best served cold or at room temperature.'
      },
      tags: ['Chicken Salad', 'Curry', 'Meal Prep', 'Make Ahead', 'Small Batch'],
      mainIngredients: ['chicken breast', 'curry spices', 'apple', 'celery', 'mayonnaise'],
      usualsCategory: '',
      heroImageAlt: 'Chicken curry salad with diced apples and celery',
      recipeImageAlt: 'Chicken curry salad tossed in homemade curry mayonnaise'
    }
];

window.MIDNIGHT_SOURCES = ['Restaurant','Grocery Store Find','Movie & TV','Book','Family & Tradition','Memory','Internet Find','Midnight Experiment'];
window.MIDNIGHT_COURSES = ['Breakfast & Brunch','Appetizers','Snacks','Soups','Salads','Main Dishes','Sides','Baking','Desserts'];
window.MIDNIGHT_CUISINES = {
  'Asia':['Japanese','Chinese','Korean','Taiwan'],
  'Southeast Asia':['Thai','Vietnamese','Filipino','Indonesian','Malaysian'],
  'South Asia':['Indian','Sri Lankan','Pakistani'],
  'Europe':['Italian','French','Spanish','Greek','Portuguese','British','German','Scandinavian'],
  'Eastern Europe & The Balkans':['Eastern European','Georgian','Ukrainian','Polish','Romanian','Hungarian','Russian','Croatian','Bulgarian'],
  'Middle East':['Lebanese','Turkish','Persian/Iranian','Israel','Palestinian'],
  'Africa':['South African','Moroccan','Ethiopian'],
  'North America':['Canadian','American','Hawaiian','Mexican','Puerto Rico'],
  'Central & South America':['Brazilian','Peruvian','Colombian','Argentinian'],
  'Oceania':['Australian','New Zealand'],
  'Global & Beyond': ['Global']
};

window.MIDNIGHT_USUALS_CATEGORIES = ['SAUCES & DRESSINGS','BASES & CRUSTS','SWEET STAPLES','MAYBE MORE…'];

/* ---------------------------------------------------------------------------------------------
   Ingredient filter rules (used by the search filter and "related recipes").
   The filter reads each recipe's mainIngredients and cleans them up with these rules:
   - hide:   never shown as a filter option
   - strip:  words removed from the FRONT of a name   (Unsalted Butter -> Butter, Sweetened Condensed Milk -> Condensed Milk)
   - alias:  exact name (lower case, after strip) -> the label shown in the filter
   Capitalisation is unified automatically, so "oyster sauce" and "Oyster Sauce" are one option.
   Rule of thumb for singular / plural: a food you count one at a time is singular (Egg, Onion, Lime);
   a food that always comes in numbers is plural (Peanuts, Mushrooms, Kidney Beans). */
window.MIDNIGHT_INGREDIENT_METRICS = {
  // Reference conversions: Canadian/US customary measures -> metric. Used by tools/recipe-builder.html to SUGGEST the metric
  // amount when you type an imperial one (you can always overwrite the suggestion).
  //
  // basis = millilitres in one measure, used for every liquid listed with metric:'ml'.
  // Confirmed: 1 Canadian cup = 250 ml. Recipe rows follow it (canned goods keep the can size and the cup figure is derived from it).
  basis: { cup: 250, tbsp: 15, tsp: 5 },
  //
  // items: metric 'g' items give grams per cup / tbsp / tsp, and per piece (each: { large: 57 }) for counted items. Only the units that were measured are listed; the others
  // are worked out from them (tbsp = cup / 16, tsp = cup / 48 or tbsp / 3). Matching is by name or alias (case-insensitive,
  // longest match wins). note = where the number came from / what to double-check.
  items: [
    // --- baking staples (g) ---
    { name: 'all-purpose flour', aliases: ['flour', 'all purpose flour'], metric: 'g', cup: 125, tbsp: 8, note: 'used in 4 recipes (124-125 g/cup)' },
    { name: 'granulated sugar', aliases: ['white sugar', 'sugar'], metric: 'g', cup: 200, tbsp: 12.5, tsp: 4 },
    { name: 'brown sugar', aliases: ['light brown sugar', 'dark brown sugar'], metric: 'g', cup: 220, note: 'recipes use 210-220 g/cup' },
    { name: 'icing sugar', aliases: ['powdered sugar', 'confectioners sugar'], metric: 'g', cup: 120, note: 'from the old builder table; 1 recipe uses 129' },
    { name: 'unsalted butter', aliases: ['butter'], metric: 'g', cup: 227, tbsp: 14.2 },
    { name: 'cornstarch', metric: 'g', cup: 128, tbsp: 8, tsp: 2.7 },
    { name: 'unsweetened cocoa powder', aliases: ['cocoa powder', 'cocoa'], metric: 'g', cup: 86, tbsp: 5.4, tsp: 1.8 },
    { name: 'baking soda', metric: 'g', tsp: 5, note: '1 recipe' },
    { name: 'cream of tartar', metric: 'g', tsp: 3, note: 'app.js table says 3; the recipe rounds 1/8 tsp up to 0.5 g' },
    { name: 'molasses', metric: 'g', cup: 328, tbsp: 20.5, note: 'recipes mix ml and g for molasses - please check' },
    { name: 'espresso powder', aliases: ['instant coffee powder'], metric: 'g', tbsp: 6, tsp: 2 },
    // --- salt and spices (g) ---
    { name: 'salt', aliases: ['kosher salt', 'sea salt'], metric: 'g', cup: 288, tbsp: 18, tsp: 6 },
    { name: 'black pepper', aliases: ['ground black pepper', 'white pepper'], metric: 'g', tsp: 2.3 },
    { name: 'cinnamon', aliases: ['ground cinnamon'], metric: 'g', tbsp: 7.8, tsp: 2.6 },
    { name: 'ground nutmeg', aliases: ['nutmeg'], metric: 'g', tsp: 2.2 },
    { name: 'ground cloves', aliases: ['cloves'], metric: 'g', tsp: 2.1 },
    { name: 'ground ginger', metric: 'g', tbsp: 6, tsp: 2 },
    { name: 'fresh ginger', aliases: ['ginger'], metric: 'g', tsp: 5, note: 'grated or minced; 4 recipes use 5 g/tsp, 3 use 3-6 g' },
    { name: 'garlic', metric: 'g', tbsp: 8.5, note: 'minced; from app.js table' },
    { name: 'ground cumin', aliases: ['cumin'], metric: 'g', tsp: 2 },
    { name: 'smoked paprika', aliases: ['paprika'], metric: 'g', tsp: 2.2 },
    { name: 'chili powder', metric: 'g', tbsp: 8, note: '1 recipe' },
    { name: 'cayenne pepper', aliases: ['cayenne'], metric: 'g', tsp: 2 },
    { name: 'mustard powder', metric: 'g', tsp: 2 },
    { name: 'garlic powder', metric: 'g', tsp: 3 },
    { name: 'onion powder', metric: 'g', tsp: 2.5 },
    { name: 'dried oregano', aliases: ['oregano'], metric: 'g', tsp: 2 },
    { name: 'sichuan peppercorns', metric: 'g', tsp: 2 },
    { name: 'lime zest', aliases: ['finely grated lime zest'], metric: 'g', tbsp: 6, tsp: 2 },
    // --- pastes, sauces and spreads (g) ---
    { name: 'ketchup', metric: 'g', cup: 272, note: '1 recipe (app.js: 240 ml)' },
    { name: 'mayonnaise', metric: 'g', cup: 240, note: '1 recipe' },
    { name: 'sour cream', metric: 'g', cup: 230, note: '2 recipes (227-232 g/cup)' },
    { name: 'cream cheese', metric: 'g', cup: 250, note: '1 recipe' },
    { name: 'tahini', metric: 'g', cup: 240, note: '1 recipe' },
    { name: 'dijon mustard', metric: 'g', tsp: 5 },
    { name: 'peanut butter', metric: 'g', tbsp: 16, note: '1 recipe' },
    { name: 'tomato paste', metric: 'g', tbsp: 16, note: '1 recipe' },
    { name: 'anchovy paste', metric: 'g', tsp: 5, note: '1 recipe' },
    { name: 'sambal oelek', aliases: ['gochujang'], metric: 'g', tsp: 5 },
    // --- nuts, crumbs, fruit, cheese (g per cup) ---
    { name: 'pecans', aliases: ['pecan halves'], metric: 'g', cup: 100 },
    { name: 'roasted peanuts', aliases: ['peanuts'], metric: 'g', cup: 120, note: '1 recipe' },
    { name: 'breadcrumbs', metric: 'g', cup: 60, note: '1 recipe' },
    { name: 'graham crackers', aliases: ['plain biscuits', 'digestive biscuits'], metric: 'g', cup: 125, note: 'finely crushed. 3 recipes use 125; app.js table says 100 - please confirm' },
    { name: 'dark chocolate', aliases: ['chocolate'], metric: 'g', cup: 150, note: 'chopped. 1 recipe uses 150; app.js table says 170 - please confirm' },
    { name: 'unsweetened shredded coconut', aliases: ['shredded coconut'], metric: 'g', cup: 80, note: '1 recipe' },
    { name: 'pitted dates', aliases: ['dates'], metric: 'g', cup: 150, note: '1 recipe' },
    { name: 'corn', metric: 'g', cup: 180, note: '1 recipe' },
    { name: 'mushrooms', metric: 'g', cup: 150, note: 'sliced. 1 recipe' },
    { name: 'shiitake mushrooms', metric: 'g', cup: 100, note: '1 recipe' },
    { name: 'water chestnuts', metric: 'g', cup: 230, note: '1 recipe' },
    { name: 'arugula', metric: 'g', cup: 28, note: '1 recipe' },
    { name: 'parmesan cheese', aliases: ['parmesan'], metric: 'g', cup: 105, note: 'grated. 1 recipe' },
    { name: 'feta cheese', aliases: ['feta'], metric: 'g', cup: 180, note: 'crumbled. 1 recipe' },
    { name: 'pumpkin puree', aliases: ['pumpkin purée'], metric: 'g', cup: 250 },
    { name: 'cooked sweet potato', aliases: ['sweet potato'], metric: 'g', cup: 250, note: '1 recipe says 250 g/cup; app.js table says 200 - please confirm' },
    { name: 'cottage cheese', aliases: ['pressed cottage cheese', 'farmer'], metric: 'g', cup: 225, note: '1 recipe (222 g/cup)' },
    { name: 'strawberries', metric: 'g', cup: 150, note: 'sliced. 1 recipe uses 136 - please confirm' },
    { name: 'apples', metric: 'g', cup: 150, note: 'varies with the cut: recipes use 150 g/cup (sliced) and 200 g/cup (diced)' },
    // --- counted items (grams per piece; the unit you type is the key, e.g. 2 large / 1 stalk) ---
    { name: 'eggs', aliases: ['egg', 'large eggs'], metric: 'g', each: { large: 57 }, note: 'recipes use 57 g per large egg (in the shell)' },
    { name: 'egg yolks', aliases: ['egg yolk'], metric: 'g', each: { large: 18 }, note: 'recipes use 18 g per large yolk' },
    { name: 'egg whites', aliases: ['egg white'], metric: 'g', each: { large: 30 }, note: 'recipes use 30 g per large white' },
    { name: 'onion', aliases: ['yellow onion', 'white onion', 'red onion'], metric: 'g', cup: 120, each: { medium: 140 }, note: 'chopped: 120 g/cup; 140 g per medium onion' },
    { name: 'celery', metric: 'g', each: { stalk: 40 }, note: 'recipes use 40 g per stalk' },
    { name: 'green onions', aliases: ['green onion', 'scallion', 'scallions'], metric: 'g', each: { stalk: 15, 'small bunch': 55 } },
    { name: 'tomato', aliases: ['tomatoes'], metric: 'g', each: { medium: 110 } },
    { name: 'red bell pepper', aliases: ['bell pepper'], metric: 'g', each: { medium: 120 } },
    // --- more spices and sweeteners ---
    { name: 'honey', metric: 'g', tbsp: 21, tsp: 7, note: 'recipes use 6-7 g/tsp; 7 g/tsp is the usual reference' },
    { name: 'ground coriander', aliases: ['coriander'], metric: 'g', tsp: 2 },
    { name: 'ground turmeric', aliases: ['turmeric'], metric: 'g', tsp: 2.8 },
    // --- liquids (ml, from basis) ---
    { name: 'whole milk', aliases: ['milk', '2% milk', '3.25% milk'], metric: 'ml' },
    { name: 'cream', aliases: ['10% cream', 'half & half', '35% whipping cream', 'whipping cream', 'heavy cream'], metric: 'ml' },
    { name: 'coconut milk', metric: 'ml' },
    { name: 'sweetened condensed milk', metric: 'ml' },
    { name: 'water', aliases: ['boiling water', 'chicken stock', 'beef broth', 'stock', 'broth'], metric: 'ml' },
    { name: 'maple syrup', metric: 'ml' },
    { name: 'vinegar', aliases: ['rice vinegar', 'apple cider vinegar', 'white vinegar', 'black vinegar'], metric: 'ml' },
    { name: 'lemon juice', aliases: ['lime juice', 'orange juice'], metric: 'ml' },
    { name: 'oil', aliases: ['olive oil', 'vegetable oil', 'neutral oil', 'sesame oil', 'chili oil'], metric: 'ml' },
    { name: 'soy sauce', aliases: ['light soy sauce', 'oyster sauce', 'fish sauce', 'worcestershire sauce', 'doubanjiang'], metric: 'ml' },
    { name: 'shaoxing wine', aliases: ['sake'], metric: 'ml' },
    { name: 'vanilla extract', metric: 'ml' }
  ]
};

window.MIDNIGHT_INGREDIENT_RULES = {
  hide: ['sugar','sesame seeds','water', 'salt', 'black pepper','Cornstarch','flour'],
  strip: ['shredded','unsalted', 'salted', 'cold', 'fresh', 'unsweetened', 'sweetened', 'all-purpose', 'all purpose'],
  alias: {
    'red chilies': 'Red Chili',
    'red chili': 'Red Chili',
    'red chillies': 'Red Chili',
    'dark brown sugar': 'Brown Sugar',
    'light brown sugar': 'Brown Sugar',
    'cinnamon stick': 'Cinnamon',
    'cinnamon sticks': 'Cinnamon',
    'ground cinnamon': 'Cinnamon',
    'whole milk': 'Milk',
    'yellow onion': 'Onion',
    'onions': 'Onion',
    'red bell pepper': 'Bell Pepper',
    'roasted peanuts': 'Peanuts',
    'peanut': 'Peanuts',
    'eggs': 'Egg',
    'egg': 'Egg',
    'egg yolks': 'Egg',
    'egg yolk': 'Egg',
    'light soy sauce': 'Soy Sauce',
    'tvorog': 'Cottage Cheese',
    'twarog': 'Cottage Cheese',
    'pressed cottage cheese': 'Cottage Cheese',
    'apples': 'Apple',
    'apple': 'Apple',
    'bananas': 'Banana',
    'banana': 'Banana',
    'limes': 'Lime',
    'lime': 'Lime',
    'lemon juice': 'Lemon',
    'sweet potatoes': 'Sweet Potato',
    'sweet potato': 'Sweet Potato',
    'tomatoes': 'Tomato',
    'crushed tomatoes': 'Tomato',
    'oranges': 'Orange',
    'cucumbers': 'Cucumber',
    'chicken breast': 'Chicken Breast',
    'chicken breasts': 'Chicken Breasts',
    'chicken thigh': 'Chicken Thighs',   
    'pecan': 'Pecans',
    'mushroom': 'Mushrooms',
    'shiitake mushroom': 'Shiitake Mushrooms',
    'kidney bean': 'Kidney Beans',
    'graham cracker': 'Graham Crackers',
    'breadcrumb': 'Breadcrumbs',
    'sesame seed': 'Sesame Seeds',
    'water chestnut': 'Water Chestnuts',
    'sichuan peppercorn': 'Sichuan Peppercorns',
    'pitted dates': 'Dates',
    'date': 'Dates',
    'dates': 'Dates',
    'anchovy paste': 'Anchovy'    
  }
};