import {FaqBuilder, InfoDropdown} from "./components/faq/faq.component";

const allFaqs: { key: string, faqs: InfoDropdown[] }[] = [
  {
    key: 'Build Your Own',
    faqs: [
      FaqBuilder.build('faq_1', 'What personalised number plates are available?', [
        'Our Build-Your-Own Plate page lets you explore a wide range of personalised private plates, offering endless possibilities to suit your style and preferences. Whether you’re looking for a plate that resembles "GE02 GE?" for George, "PE73 R??" for Peter, or even “FA57 ??? for those with a sports car, you can create endless combinations tailored to your needs.',
        'PlateX provides access to plates from the DVLA and over 40 dealers, allowing you to find the perfect private plate quickly and easily. With our advanced search features, you can filter by price, style, and specific characters to design a plate that’s both meaningful and unique.'
      ]),
      FaqBuilder.build('faq_2', 'Can I customise a private plate with my initials or name?', [
        'Absolutely! With the Build-Your-Own Plate feature, you can customise a private plate with initials, names, or any combination of letters and numbers. For instance, you can search for "MR?? TOM" to find options resembling TOM and refine the results further by choosing the initial characters or numbers.',
        'This tool is perfect for creating a plate that feels personal and unique to you.'
      ]),
      FaqBuilder.build('faq_3', 'What are the rules for creating personalised plates in the UK?', [
        '<p>When creating a personalised private plate, it must comply with DVLA regulations, which include:</p>' +
        '<ul>' +
        '<li>Following the correct UK format for prefix, suffix, or current style registrations (e.g., "GE02 GE?" or "PE73 R??").</li>' +
        '<li>Avoiding offensive or misleading combinations.</li>' +
        '<li>Displaying the plate in the standard UK font and with correct spacing.</li>' +
        '</ul>' +
        '<p>Our Build-Your-Own Plate tool ensures all displayed options meet legal requirements, so you can confidently design a plate within the rules.</p>'
      ]),
      FaqBuilder.build('faq_4', 'How do I check if my custom plate idea is available?', [
        '<p>Using the Build-Your-Own Plate tool, you can instantly check if your custom private plate idea is available. For example, enter "???1 UKE" to see options for a plate resembling "LUKE" with personalised characters. This tool searches across plates offered by the DVLA and over 40 dealers, giving you the most comprehensive view of available personalised plates.</p>' +
        '<p>If you already know the exact registration you want, use our price comparison page to find the best deals across the market. If the plate isn’t currently available, simply choose the "Notify" option, and we’ll message you as soon as it becomes available again. PlateX makes it easy to find and secure the perfect private plate.</p>'
      ]),
      FaqBuilder.build('faq_5', 'Are there restrictions on the letters and numbers I can use?', [
        '<p>Yes, there are restrictions when creating a personalised plate:</p>' +
        '<ul>' +
        '<li>You cannot use offensive or inappropriate combinations.</li>' +
        '<li>The plate must comply with UK registration formats, such as current style (e.g., "GE02 GE?"), suffix, or prefix styles.</li>' +
        '<li>Some specific combinations may be reserved or unavailable.</li>' +
        '</ul>' +
        '<p>Our tool only displays plates that meet these rules, ensuring you won’t encounter any issues with your personalised selection.</p>'
      ]),
      FaqBuilder.build('faq_6', 'How much does it cost to create a personalised plate?', [
        '<p>The cost of creating a personalised private plate varies depending on the combination\'s uniqueness and availability. Registrations that are being resold—meaning they’ve already been issued by the DVLA—tend to be more expensive than those that have never been issued before. Resale plates often carry a premium due to their rarity, popularity, or demand.</p>' +
        '<p>For example, plates with shorter or highly sought-after combinations like "PE73 R??" for Peter or "AM07 TOM" for a Tom with an Aston Martin are likely to cost more.</p>' +
        '<p>Using our Build-Your-Own Plate tool, you can see real-time pricing across over 40 dealers and the DVLA. This ensures you get the best deal on a plate that’s both meaningful and budget-friendly.</p>'
      ]),
      FaqBuilder.build('faq_7', 'Can I include a specific date or number in my custom plate?', [
        '<p>Yes, you can include meaningful numbers or dates in your personalised private plate. For example, if you’re a Tom who owns an Aston Martin, you might create a plate like "AM07 TOM," blending your initials, a personal connection, and the make of your vehicle.</p>' +
        '<p>With our Build-Your-Own Plate tool, you can easily combine specific numbers, dates, or letters to craft a plate that’s uniquely yours. Enter your desired characters, and we’ll display all available options across the DVLA and dealer databases.</p>'
      ]),
      FaqBuilder.build('faq_8', 'Why are some personalised plates more expensive than others?', [
        '<p>The price of a personalised private plate often depends on its uniqueness, popularity, and how closely it resembles a specific name or word. In the case of plates created in Build-Your-Own styles—such as current, prefix, and suffix—the most expensive tend to be those that spell out full names or interesting, funny, or common words without any additional letters or numbers.</p>' +
        '<p>For example:</p>' +
        '<ul>' +
        '<li>AS11 LEY (current style), which spells "ASHLEY," was marketed for £750,160.</li>' +
        '<li>J4 MES (prefix style), which resembles "JAMES," was marketed for £275,160.</li>' +
        '<li>NAD IR (suffix style), which spells "NADIR," was marketed at £640,720.</li>' +
        '</ul>' +
        '<p>These plates are highly sought after due to their rarity and immediate recognisability. However, more affordable personalised plates can still be created by incorporating extra letters or numbers. With PlateX\'s Build-Your-Own Plate tool, you can find options that balance personalisation and budget while searching for the best prices across the market.</p>'
      ]),
      FaqBuilder.build('faq_9', 'Can I finance a custom private plate?', [
        '<p>Yes, financing is available for many custom private plates, making it easier to spread the cost of your perfect plate. After using the Build-Your-Own Plate tool to design and select the registration you want, you can compare prices for that specific plate across the market.</p>' +
        '<p>With PlateX, you can also filter results to include only dealers that offer bespoke finance options or payment plans through Klarna. This ensures you can choose a personalised plate that suits both your style and your budget, with flexible payment options to make it more accessible.</p>'
      ]),
      FaqBuilder.build('faq_10', 'What happens if my desired combination isn’t available?', [
        '<p>If your desired private plate combination isn’t available, don’t worry! Enter the combination into our price comparison search tool to perform a thorough market-wide search. If no results appear, simply select the "Notify" option, and we’ll message you if that specific registration comes to market.</p>' +
        '<p>Alternatively, you can:</p>' +
        '<ul>' +
        '<li>Use the Build-Your-Own Plate feature to try alternate combinations, such as adjusting letters or numbers (e.g., switching "GE02 GE?" to "GE02 GEX").</li>' +
        '<li>Use our super-search tool to search for related words or names, helping you discover other great options that might suit your needs.</li>' +
        '</ul>' +
        '<p>PlateX ensures you have every possible option to find the perfect plate!</p>'
      ])
    ]
  },
  {
    key: 'Compare',
    faqs: [
      FaqBuilder.build('faq_1', 'Why Use PlateX?', [`Almost all registrations on the market are listed with multiple dealers at varying prices, sometimes with over a 30% difference. This makes it crucial to check PlateX before making a purchase to ensure you get the best deal.`,
        `Examples of Savings</p><ul>
      <li><strong>New Issue Private Plates around £250:</strong> By using PlateX, you could save between £14 and £80 compared to other listings.</li>
      <li><strong>New Issue Private Plates around £600:</strong> Potential savings range from £28 to an impressive £192 when using our comparison tool.</li>
      <li><strong>New Issue Private Plates around £1000:</strong> As the price rises so do the potential savings and using pour price comparison could save you £45 to a whopping £272</li>
      <li><strong>Preowned Registrations:</strong> For preowned registrations, the savings can be substantial, sometimes reaching over £10,000 just by comparing prices and choosing the right dealer.</li>
      <li><strong>Record-Breaking Savings:</strong> The most astonishing saving found through PlateX was £20 million on the prestigious registration "F1", which was listed by different dealers with prices ranging from £15 million to £35 million. While this extreme price might be aimed at attracting media attention, it highlights the immense value of PlateX price comparison.</li>
      </ul>`]),
      FaqBuilder.build('faq_2', 'Why should I use PlateX price comparison service? ', [`The answer is simple: our price comparison service helps you save money. Just as you compare car and home insurance quotes on price comparison sites such as GoCompare and Compare the Market, you can compare prices of a particular private plate with PlateX to find the best quote.`, `By using our free service, you can avoid overpaying and find the best price for your perfect private plate combined with extras such as a pair of acrylic plates or a fully managed transfer service.   PlateX plate compare even allow you to filter result to include options for payment by finance or Klarna.`]),
      FaqBuilder.build('faq_3', 'How Do You Show So Many Registration Prices?', [`As a private plate portal and price comparison site, we strive to display as many private registrations as possible, regardless of whether the dealer is a customer of PlateX.`, `Most cherished registration prices are updated automatically, while others are refreshed by our team at least once a day, and some several times. However, since private plate dealers may update their prices more frequently, PlateX does not guarantee that prices are always correct. Always double-check the price on the private plate dealer’s website before completing a purchase to ensure accuracy.`]),
      FaqBuilder.build('faq_4', 'How Do You Sort the Prices for Private Plates?', [`PlateX price comparison service displays results starting for the lowest priced dealer supplying just the private registration number on a V750 certificate of entitlement to the most expensive.`, `However, PlateX users can toggle options to show the lowest price with a set of standard physical number plates (when offered by the dealer) and/or the popular transfer service, where a private plate dealer handles all the required documentation to transfer your new personal registration to your car.`]),
      FaqBuilder.build('faq_5', 'Does PlateX Also Sell Private Plates?', [`No, PlateX does not own or sell any registrations directly. PlateX is an information service, price comparison site, and listing service. We act as a portal to the entire personal registration market, and our sophisticated search algorithm and tools help users find their perfect private plate.`])
    ]
  },
  {
    key: 'Dateless',
    faqs: [
      FaqBuilder.build('faq_1', 'What are dateless number plates?', [`Dateless number plates, also known as cherished plates, are UK vehicle registrations issued before 1963 that lack an age identifier. They typically feature formats such as <a href="/plate-detail/ABC123">ABC 123</a> or <a href="/plate-detail/123ABC">123 ABC</a>, making them timeless and suitable for vehicles of any age. The absence of a date marker allows owners to conceal the age of their vehicle, adding a touch of classic elegance.`, `Dateless registrations are highly sought after due to their rarity, historical significance, and exclusivity. In fact, the vast majority of the most expensive private plates ever sold or currently available on the market are dateless, including iconic examples like A 1 and F 1, which have fetched record-breaking prices. These plates are considered the ultimate statement of prestige among collectors and enthusiasts.`]),
      FaqBuilder.build('faq_2', 'Why are dateless plates called cherished registrations?', [`The term "cherished number plates" has been used in the UK to describe vehicle registrations that hold personal or historical significance. While the exact origin of the phrase is not well-documented, it has been commonly used by the Driver and Vehicle Licensing Agency (DVLA) and private registration dealers to refer to plates that are particularly valued by their owners. These plates often feature unique combinations, such as initials or short numbers, and are prized for their rarity and the ability to conceal a vehicle's age. The term "cherished" reflects the personal attachment and pride that owners have for these distinctive registrations.`]),
      FaqBuilder.build('faq_3', 'Are dateless number plates a good investment?', [`Dateless number plates are often considered a solid investment due to their rarity and timeless appeal. Unlike standard plates, they lack an age identifier, allowing them to be assigned to vehicles of any age, which adds to their versatility and desirability. The market for these plates has shown consistent growth, with many appreciating in value over time. For example, the registration '<a href="/plate-detail/25O">25 O</a>' sold for £518,000, highlighting the potential for significant returns. Investors are drawn to dateless plates not only for their aesthetic appeal but also for their potential to yield substantial profits, making them a popular choice among collectors and enthusiasts.`]),
      FaqBuilder.build('faq_4', 'What is the difference between a dateless plate and a personalised plate?', [`Dateless plates, such as <a href="/plate-detail/999AB">999 AB</a>, are historic registrations issued before 1963 that lack age identifiers. Their timeless design makes them suitable for any vehicle, regardless of its age. These plates often feature shorter combinations of letters and numbers, adding to their exclusivity and prestige.`, `Personalised plates, on the other hand, are modern creations designed to reflect personal interests, names, or initials, using formats like <a href="/plate-detail/G302RGE">G302 RGE</a> or <a href="/plate-detail/PE73RRR">PE73 RRR</a>. These plates incorporate more recent registration styles, such as prefix, suffix, or current formats, and often include age identifiers.`, `While both dateless and personalised plates allow vehicle owners to showcase individuality, dateless registrations hold additional appeal due to their rarity and historical significance. Their enduring demand among collectors and enthusiasts often makes them a valuable long-term investment.`]),
      FaqBuilder.build('faq_5', 'How do I find dateless number plates for sale?', [`On our dedicated Dateless Registrations page, finding your perfect plate is simple. Start by selecting the format you prefer, such as <a href="/dateless-search/*x-">1 letter + 1 number</a> or <a href="/dateless-search/***x---">3 letters + 3 numbers</a>, from our dropdown menu. You can then browse all available dateless private plates in that format from dealers across the market.`, `If you’re looking for something more specific, customise the search by entering your preferred letters or numbers. Alternatively, try our Initials Search tool, which shows all matching dateless registration options featuring your chosen initials. PlateX ensures a seamless search experience to help you find the ideal cherished plate.`]),
      FaqBuilder.build('faq_6', 'Why are dateless number plates so expensive', [`Dateless number plates command higher prices due to several key factors: </p><ul>
      <li><strong>Rarity: </strong>Issued before 1963, these plates are limited in number. Many have been lost or retired, making the remaining ones scarce and highly sought after.</li>
      <li><strong>Timeless Appeal:</strong>Lacking age identifiers, dateless plates can be assigned to vehicles of any age without revealing the vehicle's year of manufacture. This versatility enhances their desirability among collectors and enthusiasts.</li>
      <li><strong>Prestige and Personalisation:</strong>Short, memorable combinations like 'AB 1' are not only highly individual but also exude a sense of prestige. Plates featuring initials or significant numbers often hold personal value, further driving demand.</li>
      <li><strong>Investment Potential:</strong>The limited supply and consistent demand have led to significant appreciation in value over time. For instance, the registration '25 O' sold for £518,000, highlighting the strong investment potential of dateless plates.</li>
    </ul>`]),
      FaqBuilder.build('faq_7', 'Can I transfer a dateless plate to any car?', [`Yes, dateless registrations can be transferred to any car, regardless of its age. Since they lack an age identifier, they can legally be assigned to both modern and classic vehicles. The DVLA oversees the transfer process, ensuring that your cherished plate is officially linked to your car. PlateX connects you with dealers who can guide you through this seamless transfer process.`]),
      FaqBuilder.build('faq_8', 'What is the oldest dateless plate ever issued?', [`The UK's first vehicle registration plate, <a href="/plate-detail/A1">A 1</a>, was issued in 1903 by the London County Council. However, it was not the earliest plate assigned nationwide. Records suggest that <a href="/plate-detail/DY1">DY 1</a> was issued in Hastings on 23 November 1903, predating <a href="/plate-detail/A1">A 1</a>. These early dateless plates, lacking age identifiers, are highly prized for their historical significance and rarity.`]),
    ]
  },
  {
    key: 'Info',
    faqs: [
      FaqBuilder.build('faq_6', 'Which sellers are shown on PlateX?', [
        `PlateX aims to give users the broadest possible view of the UK number plate market. We list both DVLA-issued registrations and resale plates from dealers whose stock is publicly available online. Many of these dealers are DVLA-approved resellers.`,
        `We do not act as a classified site for private individuals, nor do we sell number plates ourselves. PlateX is an independent aggregator and discovery platform—not a dealer—and we do not compete with the sellers whose listings appear on the site.`,
        `Dealers are not required to pay or register in order to be listed. Our goal is to show as many relevant, available number plates as possible in one place—so users can browse with confidence and explore the market more easily.`
      ]),
      FaqBuilder.build('faq_7', 'How do you choose which dealers to include?', [
        `Our priority is to reflect what’s publicly available across the market. We focus on DVLA-approved dealers and other established sellers with online stock.`,
        `PlateX includes both partners and non-partners to offer a broader market view—but always links users back to the original source to complete the purchase.`
      ]),
      FaqBuilder.build('faq_8', 'Do dealers pay to be listed?', [
        `No. PlateX is not charging dealers during our current testing and development phase. Our focus is on refining the platform, improving the user experience, and demonstrating value to both buyers and sellers.`,
        `In time, some dealers may choose to become paying partners at the end of trial periods, gaining access to enhanced tools, real-time analytics, and improved visibility. However, this will not affect how search results are ranked or displayed to users.`,
        `If you are a dealer and would like to have your inventory added to PlateX, please get in contact.`
      ]),
      FaqBuilder.build('faq_9', 'I am a dealer and would like our stock featured on PlateX', [
        `We’re currently welcoming new dealers to the platform. During our developmental phase, we’re offering a free 3-month trial with no commitment.`,
        `If you’d like to see how PlateX works, we’ll walk you through our unique approach to helping dealers drive more visibility, engagement, and sales—without upfront listing fees or long-term contracts.`,
        `Get in touch at info@platex.co.uk to learn more or get started.`
      ]),
      FaqBuilder.build('faq_10', 'Does PlateX sell number plates?', [
        `No. PlateX is not a dealer or reseller. We do not sell plates, set prices, or handle transactions. Our role is to help users discover and compare listings. Once a user finds a plate they like, they’re redirected to the original seller’s website to complete the purchase directly.`,
        `All plate listings, descriptions, and pricing remain the property of their respective sellers. PlateX does not claim ownership of this content and simply aggregates what is already publicly available to enhance discoverability.`
      ]),
      FaqBuilder.build('faq_11', 'How does PlateX compare so many plates across the market?', [
        `PlateX uses a combination of automated tools and manual processes to gather public listing data from across the number plate industry.`,
        `We index stock from DVLA’s database, DVLA-approved dealers, and other reputable resellers to help users explore and compare available plates in one place. Our system continually improves through regular updates and new user searches.`
      ]),
      FaqBuilder.build('faq_12', 'How does PlateX rank or sort listings?', [
        `Where multiple listings for the same plate exist, PlateX may display them in ascending price order, showing the lowest known price first.`,
        `Other sorting options—such as keyword relevance, style, or price filters—can be applied by the user.`,
        `If no pricing is available or listings differ in format (e.g. suffix vs. dateless), these are shown based on search relevance.`
      ]),
      FaqBuilder.build('faq_13', 'Why are some results missing or incomplete?', [
        `While we strive to reflect the market as fully as possible, there may be delays or gaps for dealers we don’t yet partner with directly.`,
        `Some pricing and availability data may be limited or outdated. As we continue onboarding more dealers, we expect our coverage to become more consistent and comprehensive.`
      ]),
      FaqBuilder.build('faq_14', 'How up to date is the information?', [
        `Listings are based on public availability and regularly refreshed.`,
        `However, as not all dealers are partnered directly with PlateX, there may be occasional delays in updating availability or pricing.`,
        `All purchase links go directly to the dealer’s site, where the latest details can be confirmed.`
      ]),
      FaqBuilder.build('faq_15', 'Are prices on PlateX always accurate?', [
        `We aim to keep prices as current as possible by regularly checking dealer websites and updating our database.`,
        `However, we cannot guarantee accuracy in real time, especially for stock we do not receive directly from partners.`,
        `We always recommend double-checking the final price on the seller’s own website before making a purchase.`
      ]),
      FaqBuilder.build('faq_16', 'How can I report an issue?', [
        `If you’ve noticed an error in a listing—such as an incorrect price, a plate that’s no longer available, or a broken link—please email info@platex.co.uk and we’ll look into it promptly.`,
        `For any other concerns about a listing or how it appears on PlateX, you’re also welcome to contact us. We aim to ensure accuracy and fairness across the platform and will review any issues carefully.`
      ]),
      FaqBuilder.build('faq_17', 'Can I trust the sellers?', [
        `While we aim to include only established and visible dealers, PlateX cannot independently verify or guarantee every seller’s reliability.`,
        `Buyers should always read the terms on the dealer’s own site before making a purchase.`
      ]),
    ]
  },
  {
    key: 'Initials',
    faqs: [
      FaqBuilder.build(
        'faq_2',
        'What are the benefits of choosing initials for a personalised number plate?',
        [
          `Choosing initials for a personalised plate adds timeless appeal and versatility, offering a discreet yet meaningful way to make your vehicle uniquely yours. Whether you choose a single letter like "S," a two-letter combination such as "AB," or a three-letter sequence like "JSM," initials provide an elegant and professional touch. Single-letter plates are particularly prestigious, while two- and three-letter combinations offer a personal option with wider affordability.`,
          `Alongside the highly sought-after but often expensive <a href="/articles/dateless-number-plates">dateless registrations</a> like "A 1" or "AB 23," <a href="/articles/private-number-plates">current-style registrations</a> beginning with "OO" are gaining popularity. Plates such as "OO11 ABC" mimic the look of dateless formats like "0011 ABC" but at a significantly lower cost, offering premium style on a budget.`,
          `Initials plates are not only stylish but also have broad resale appeal, making them a smart choice for personalisation and future investment.`
        ]
      ), FaqBuilder.build(
        'faq_3',
        'Can I find initials combined with specific numbers for a personalised plate?',
        [
          `Yes, personalised plates can pair initials with meaningful numbers, creating a unique and personal combination. For example, "JS23" might represent John Smith born in 2023, while "AB75" could signify a milestone year. This mix of letters and numbers allows for endless customisation.`,
          `Using the PlateX Initials Search tool, you can find plates that combine your desired initials with significant numbers, such as birth years, anniversaries, or lucky digits. Formats like "LM19" or "CH64" are popular choices for adding a personal touch.`,
          `While dateless plates offer a timeless appeal, current-style plates starting with "OO" are a rising trend. Combinations like "OO23 AB" mimic the premium look of dateless styles such as "0023 AB" but at a more affordable price, making them an excellent option for stylish personalisation.`,
          `Combining initials with numbers is a great way to create a distinctive and memorable personalised plate that reflects your identity or celebrates a special moment.`
        ]
      ), FaqBuilder.build(
        'faq_4',
        'How do initials plates compare in cost to full name plates?',
        [
          `Initials plates are generally more affordable than full name plates, largely due to their greater availability and flexibility. Full name plates, such as those featured on our <a href="/names">Perfect Name Plates</a> page, are rare and often command premium prices due to their uniqueness. In contrast, initials plates offer numerous combinations, such as "AB 1-99" or "JS 23," making them more accessible to a wider audience.`,
          `With our Initials Search, you can explore a variety of options tailored to your desired initials, including plates from the <a href="/dateless-search">Dateless Search</a> for a timeless look. For those seeking something truly exclusive, our <a href="/number-1">Number 1</a> page highlights the most coveted dateless plates featuring initials paired with the prestigious single-digit "1."`
        ]
      ), FaqBuilder.build(
        'faq_5',
        'Can I purchase a personalised number plate without currently owning a vehicle?',
        [
          `Yes, you can purchase a personalised plate featuring your initials even if you don’t own a vehicle yet. The DVLA allows you to hold the registration on a V750 Certificate of Entitlement for up to 10 years, ensuring your desired plate is reserved until you’re ready to use it.`,
          `This option is particularly useful for initials plates, as these combinations are often highly sought after and may sell out quickly. By securing your plate in advance, you avoid the risk of losing the perfect match.`,
          `When you’re ready to assign the plate to a vehicle, the process is simple and can be done online or by post through the DVLA. This flexibility allows you to personalise your car at your convenience, making initials plates a smart and future-proof choice.`
        ]
      ), FaqBuilder.build(
        'faq_6',
        'Can I finance initials plates?',
        [
          `Yes, many cherished registration dealers offer flexible payment options, including services like Klarna for splitting payments into instalments and bespoke finance packages for higher-value plates. These options make it easier to spread the cost of your perfect initials plate.`,
          `At PlateX, you can compare prices across multiple dealers and filter results to show those offering finance. Whether you’re seeking a premium dateless plate or a more budget-friendly option, you can find a deal that suits your budget and payment preferences.`,
          `Financing initials plates is a convenient way to secure a personalised registration without paying the full amount upfront, ensuring you don’t miss out on the perfect plate for your vehicle.`
        ]
      ),
      FaqBuilder.build(
        'faq_7',
        'Are there any vehicles that cannot display a personalised number plate?',
        [
          `Yes, there are certain vehicles that cannot display personalised number plates, including plates featuring initials. Personalised registrations cannot be assigned to vehicles with a 'Q' registration, as these indicate the vehicle’s age or identity is uncertain. Similarly, vehicles that do not require an MOT or HGV certificate, such as tractors, agricultural machinery, or some specialist vehicles, are also ineligible.`,
          `For those considering initials plates, it’s important to note that the same restrictions apply. If your vehicle falls under these categories, you won’t be able to assign an initials plate or any other personalised registration. Additionally, the plate must meet all DVLA regulations and be assigned to a qualifying vehicle before it can be legally displayed.`
        ]
      )
    ]
  },
  {
    key: 'Buy Landing',
    faqs: [
      FaqBuilder.build('faq_0', 'Why isn’t my registration showing on PlateX?', [
        `If your number plate is currently for sale with a dealer but not appearing on PlateX, there are a couple of possible reasons:`,
        `<ul>
    <li>While we strive to reflect the market as fully as possible, there may be delays or gaps for dealers we don’t yet partner with directly. Some pricing and availability data may be limited or temporarily out of sync. As we continue onboarding more dealers, our coverage is becoming more consistent and comprehensive.</li>
    <li>In some instances, a dealer may have specifically requested that certain registrations—particularly those they’re marketing on behalf of private clients—not be indexed on PlateX. If your registration falls into this category and you would like it to appear on our platform, we recommend contacting the dealer currently listing it to discuss whether they are open to wider exposure through PlateX.</li>
  </ul>`
      ]),
      FaqBuilder.build('faq_1', 'What are private plates for cars?', [`Private number plates, also known as <a href="/articles/private-number-plates">personalised</a> or <a href="/articles/cherished-number-plates">cherished plates</a>, are vehicle registration numbers customised to reflect personal significance, such as a name, <a href="/initials-search">initials</a>, or a meaningful word. Unlike standard registration numbers issued sequentially, private number plates allow vehicle owners to choose unique combinations that hold personal value.`, `In the UK, the Driver and Vehicle Licensing Agency (DVLA) is responsible for issuing and regulating all vehicle registration numbers, including private number plates. Owners can purchase these plates directly from the DVLA or through authorised dealers. Once acquired, a private number plate can be assigned to a vehicle, replacing its original registration number.`, `While private number plates offer a unique way to personalise a vehicle, they must adhere to strict legal requirements regarding format, font, and spacing to ensure they are clearly readable and comply with road regulations. It’s also not permitted to use a private number plate to make a vehicle appear newer than it is, such as assigning a plate with a newer age identifier to an older car.`, `Private number plates provide an excellent way for vehicle owners to add a personal touch, combining individuality with practicality, all while following established UK registration guidelines.`]),
      FaqBuilder.build('faq_2', 'How do I buy a private number plate?', [`Finding your ideal private number plate on PlateX is simple and convenient. Our platform lets you search for available registrations from over 40 dealers across the market in one place. Not only does this mean you won’t miss out on your perfect plate but with our <a href="/compare">price comparison technology</a> you can compare prices, filter by specific features, and even view dealers offering flexible payment options like bespoke finance or Klarna. Once you’ve found your perfect private plate, you’ll be redirected to the dealer's site to complete your purchase. PlateX makes it easy to find the best deal on cherished registrations while providing all the necessary information to make an informed choice.`]),
      FaqBuilder.build('faq_3', 'Do personalised plates make a good gift?', [`Private number plates are increasingly popular as thoughtful and memorable gifts. They allow recipients to showcase their name, initials, or interests in a unique way, making them ideal for celebrating special occasions such as birthdays, anniversaries, or milestones. A private number plate is a gift that combines practicality with a personal touch, ensuring it remains meaningful for years to come.`, `The market for private number plates has expanded significantly, offering options to suit a variety of budgets. To help you find the perfect gift, PlateX developed our Super-Search, the most advanced registration search, returning users a curated list of matched registration plates from across the market.  You can also explore our specific search tools including, <a href="initials-search">initials</a>, <a href="byo-search">build-your-own</a> and <a href="/dateless-search">dateless</a> or sort though our curated lists such as <a href="/names">perfect name plates</a>, <a href="/number-1">Number 1</a> registrations, and plates priced <a href="/under-200">below £200</a>.`]),
      FaqBuilder.build('faq_4', 'What is the cost of a private number plate?', [`The cost of a private number plate can vary significantly depending on factors such as the rarity of the plate, its popularity, and its uniqueness. Some cherished registrations are highly sought after and can command premium prices, while others are more affordable with prices <a href="/under-200">below £200</a>. PlateX provides an easy way to <a href="/compare">compare prices</a> from over 40 dealers across the market, helping you find the best deal on private plates. PlateX ensures you have access to a wide range of options, whether you’re looking for a personalised plate or a <a href="/number-1">number 1</a> registration, so you can make a purchase within your budget.`]),
      FaqBuilder.build('faq_5', 'Can I make payments for my private number plate in instalments?', [`Yes, PlateX allows you to filter your search results to show dealers that offer flexible payment options, including bespoke finance or payments via Klarna. When browsing private number plates, you can quickly compare these options and select a dealer that meets your preferred payment terms. Once you’ve chosen your cherished registration, the payment process is handled directly by the dealer on their website, so you can enjoy a seamless buying experience with the option to spread the cost.`]),
      FaqBuilder.build('faq_6', 'What is the difference between a cherished registration and a personalised plate?', [`A cherished registration is a unique, highly sought-after number plate that typically features a specific combination of numbers and letters, often of historical or personal significance. A personalised plate, on the other hand, allows you to create a custom registration based on your name, <a href="/initials-search">initials</a>, or a meaningful word. Both types of plates are available through PlateX, where you can compare prices and select from over 40 dealers across the market. Whether you’re looking for a premium cherished registration or a personalised plate that reflects your individuality, PlateX provides a comprehensive and user-friendly way to find your perfect plate.`]),
      FaqBuilder.build('faq_7', 'Can I choose a personalised plate for a new car?', [`Yes, absolutely! Not only can you choose a personalised plate for your new car, but if you’d like to keep your vehicle on the correct new year plate while still personalising it, PlateX offers the perfect solution with our unique <a href="/new-release/25">New Issue collection</a>.`, `Using our specially developed word-finding algorithm, we uncover potential personalised plate combinations within upcoming releases. These future registrations are ideal for creating a personalised touch while maintaining the correct year identifier. To explore these options, visit our <a href="/new-release/25">New Issue page</a>.  Future releases of personalised plates are only accessible to users who are logged in.`]),
      FaqBuilder.build('faq_8', 'How long does it take to transfer a private number plate?', [`The transfer process for a private number plate typically takes around 7-10 days, depending on the circumstances. When purchasing through PlateX, once you've chosen your ideal registration and completed the purchase through the dealer's website, the transfer will be handled by the dealer. You'll receive all necessary documentation to ensure the registration is transferred to your vehicle or to a certificate, and you’ll be kept updated throughout the process. Our platform also ensures that you can easily track the progress of your transaction with the dealer.`]),
      FaqBuilder.build('faq_9', 'How do I transfer my private number plate to another car?', [`To transfer a private number plate to another car, you’ll need to submit the appropriate forms to the DVLA. This process can be done online or by post. Once you’ve completed your purchase via PlateX, the dealer will guide you through the necessary steps, including providing the required paperwork. We also recommend using the DVLA's online services to speed up the process. For a more detailed guide on how to transfer your private number plate, visit our <a href="/articles/how-to-transfer-a-registration">Transfer Your Private Plate</a> page, where you’ll find all the information you need to ensure a smooth and seamless transfer.`]),
      FaqBuilder.build('faq_10', 'What is the role of the DVLA in private number plates?', [`The Driver and Vehicle Licensing Agency (DVLA) is the official body responsible for issuing and regulating all vehicle registration numbers in the UK, including cherished registrations. They maintain a comprehensive database to ensure each registration is unique and correctly assigned.`, `When acquiring a cherished registration, the DVLA oversees the assignment process to a vehicle, which includes verifying that the vehicle meets specific criteria and updating its records to reflect the new registration number. This process involves a statutory transfer fee of £80, payable to the DVLA.`, `At PlateX, we gather data from third-party dealers and strive to display prices that include the transfer fee wherever possible. This ensures that buyers have a clear understanding of the total cost involved in purchasing their desired cherished registration.`]),
      FaqBuilder.build('faq_11', 'How can I search for private number plates with specific initials?', [`Finding private number plates with specific <a href="/initials-search">initials</a> is easy with PlateX. Our dedicated Initials Search page allows you to browse the best options across the market, tailored to showcase your desired initials.`, `This feature doesn’t just focus on premium, often expensive, dateless registrations but also includes more budget-friendly options from the <a href="/articles/private-number-plates">Current</a> and <a href="/articles/prefix-number-plates">Prefix</a> series. PlateX ensures a comprehensive selection, giving you the flexibility to find a plate that matches your style and budget.`, `You can further refine your search by sorting results by price or filtering for dealers offering flexible payment options like Klarna or bespoke finance, making it easier than ever to find your perfect personalised plate.`]),
      FaqBuilder.build('faq_12', 'What is the difference between a cherished registration and a personalised plate?', [`A cherished registration is a unique, highly sought-after number plate that typically features a specific combination of numbers and letters, often of historical or personal significance. A personalised plate, on the other hand, allows you to create a custom registration based on your name, initials, or a meaningful word. Both types of plates are available through PlateX, where you can compare prices and select from over 40 dealers across the market. Whether you’re looking for a premium cherished registration or a personalised plate that reflects your individuality, PlateX provides a comprehensive and user-friendly way to find your perfect plate.`]),
      FaqBuilder.build('faq_13', 'Do private number plates make a good investment?', [`Private number plates, especially rare or unique ones, can indeed be a solid investment. Their value often increases over time as demand for distinctive or meaningful registrations grows, with some cherished registrations selling for significant sums. For instance, with PlateX, you can explore all available private number plates and compare prices across multiple dealers to find the best deal. Whether you’re considering a premium number 1 registration or a more affordable personalised plate, our platform provides the tools you need to uncover plates with strong investment potential.`, `One of the best investment opportunities often comes from <a href="/new-release/25">new issue registrations</a>. With nearly 8 million new combinations introduced in each release, excellent plates can sometimes be overlooked by the DVLA. These plates, instead of being held back for auction, are assigned a system-generated fixed price based on specific metrics. This open release day can be likened to the great land claims or gold mining claims of the past—if you’re quick and secure a sought-after plate, you could potentially make thousands of pounds. For example, the registration <a href="/plate-detail/KN19HTS">KN19 HTS</a> was released at the fixed price of £399, while its sister plate, <a href="/plate-detail/KN16HTS">KN16 HTS</a>, which went to auction, sold for an astonishing £36,802.`, `Even if you don’t strike gold with an exceptional plate like this, many less extreme word plates also appreciate in value. As time passes, the market for buyers with vehicles eligible to receive year-specific registrations expands, driven by the increasing number of newer cars sold. This growing demand often leads to higher resale values for personalised plates purchased early in their release.`, `With PlateX’s comprehensive search tools, you can identify these promising opportunities within the private number plate market, whether you’re searching for a cherished registration or exploring future releases.`]),
    ]
  },
  {
    key: 'Names',
    faqs: [
      FaqBuilder.build('faq_1', 'Can I make a personal name number plate with my name?', [`Certainly! Creating a personalised name number plate for your name is possible in most instances. However, personalised number plates have a maximum limit of 7 characters.  Therefore, if your name is longer, you may need to abbreviate it.`, `Additionally, it's worth mentioning that all UK number plate styles must include at least one number.  The best name number plates perfectly integrate one or more numbers that closely resembles one of the letters in that name.`]),
      FaqBuilder.build('faq_2', 'What do you mean by a perfect name plate?', [`When we discuss a "perfect name plate," we do so in the context of the optimal personalised number plate achievable within the UK regulatory framework. It's important to note that all UK number plates must incorporate at least one numerical digit, making it impossible to spell a word using only letters.`, `Therefore, a perfect name plate in this context refers to a personalised number plate that includes a number that very closely resemble a letter. A great example is the private plate "J4 MES," where the numerical digit "4" seamlessly substitutes for the letter "A."`]),
      FaqBuilder.build('faq_3', 'Is there a perfect personal number plate for my name?', [`Absolutely! PlateX gives you access to number plates from the DVLA, professional dealers and private sellers giving you the greatest chance to find the perfect personalised number plate for your name.`, `Dive into our exclusive selection of name number plates, meticulously curated to showcase the perfect name plates. If you cannot find your name there, simply toggle the search settings to include sold plates.  If the ideal match still eludes you, try our Smart Search, the industry’s most powerful number plate search engine to scour the entire market for the best registrations tailored to your name.`, `With access to the entire market and advanced search capabilities, you can be sure to secure your ideal personalised number plate.`]),
      FaqBuilder.build('faq_4', 'Are name number plates expensive?', [`The Perfect name number plates are highly sought after and can command very high prices however that generally depends on the popularity of the name.  Indeed, for a few less common names, the matching perfect plate still remains as unissued stock by the DVLA, giving some lucky individuals a chance to buy their perfect name plate at a fraction of the price on the resale market.`, `In general, the cost of name plates depends on both the popularity of the name and how easy it is to recognise.`, `Combinations that most clearly represent your name will usually be the most expensive, however with over 70 million registrations for sale there are always options to suit all budgets.  Use our smart search to see your selection and then compare prices to find the best deal.`]),
    ]
  },
  {
    key: 'New Release',
    faqs: [
      FaqBuilder.build('faq_1', `When will the DVLA release the new '75' Series Registrations?`, [`The Driver and Vehicle Licensing Agency (DVLA) is anticipated to release the '75' series registrations around May 2025. This release will introduce approximately 8 million new vehicle registration numbers into circulation, providing a vast array of options for those interested in private number plates.`]),
      FaqBuilder.build('faq_2', `What does the '75' relate to in the registration?`, [`In the UK vehicle registration system, the '75' serves as the age identifier within the standard format: two letters (indicating the area code), two numbers (the age identifier), and three random letters. This format has been in use since September 2001 and helps determine the vehicle's registration period.`]),
      FaqBuilder.build('faq_3', `How does the number 75 relate to 2025?`, [`The age identifier in UK registrations changes biannually. For vehicles registered between March and August, the identifier corresponds to the last two digits of the year (e.g., '25' for 2025). For registrations from September onwards, 50 is added to the year's last two digits, resulting in '75' for vehicles registered from September 2025 onwards. This system aids in identifying the vehicle's registration period at a glance.`]),
      FaqBuilder.build('faq_4', `Are all '75' registrations seven characters long?`, [`Yes, all '75' series registrations will consist of seven characters, adhering to the current format introduced in September 2001. This format includes two letters (area code), two numbers (age identifier), and three random letters, distinguishing it from previous formats like prefix, suffix, and dateless registrations.`]),
      FaqBuilder.build('faq_5', `How much will '75' Private Registrations cost?`, [`The cost of '75' private registrations is expected to range from £399 to £3,999, depending on how the DVLA perceives factors such as the desirability and uniqueness of the combination. The DVLA may determine that highly sought-after personalised plate combinations could command higher prices, especially those featuring popular names or words, and choose to hold these back to auction.`]),
      FaqBuilder.build('faq_6', `Is it true that the DVLA holds back all the good plates to go to auction?`, [`The DVLA does reserve certain registrations for auction, particularly those anticipated to attract significant interest and higher bids. However, identifying these valuable combinations among nearly 8 million new registrations per release is a considerable task. Examples of '74' registrations held back for auction include:`, ``, `These selections demonstrate the DVLA's strategy to auction registrations with potential for higher value due to their distinctive combinations.`, `</p><ul><li>OC74 NES</li><li>NA74 LYA</li><li>NA74 SHA</li><li>NO74 BLE</li><li>OC74 GON</li><li>GE74 WAY</li><li>MA74 DOR</li></ul><p>`, `These selections demonstrate the DVLA's strategy to auction registrations with potential for higher value due to their distinctive combinations.`]),
      FaqBuilder.build('faq_7', `Are new release private plates a good investment?`, [
        `Yes, absolutely! At PlateX, we leverage our advanced search algorithm to uncover word plates that may otherwise go unnoticed. Our findings include many one- and two-word perfect plates from the Current series, all of which are added to our <a href="/new-release/75">New Release</a> page for easy browsing. This technology ensures that no opportunity is missed for securing unique and meaningful plates at fixed prices.`,
        `While the DVLA does hold back many notable word plates for auction, some valuable combinations still slip through to general release. For instance, the plate <a href="/plate-detail/KN19HTS">KN19 HTS</a> was sold during general release for only £399, while its sister plate, <a href="/plate-detail/KN16HTS">KN16 HTS</a>, was reserved for auction and fetched an impressive £36,802—nearly 100 times more!`,
        `To ensure you don’t miss out, registered users on PlateX gain exclusive access to potential word plate combinations weeks ahead of the general release.`
      ]),
      FaqBuilder.build('faq_8', `I cannot access the Future 75 Registration page`, [
        `Access to view potential new word registrations on the <a href="/new-release/75">Future 75 Registration</a> page is exclusively available to logged-in users. This ensures that our registered users gain early and exclusive access to potential word plate combinations uncovered by our advanced search technology.`
      ]),
      FaqBuilder.build('faq_9', `Where can I view the future issue “75” word plates?`, [
        `You can see all the word plate results first in our Future Issue - 75 Reg page.`
      ]),
      FaqBuilder.build('faq_10', `Looking for something more personal?`, [
        `The best way to find a personalised plate for your car is by using our advanced <a href="/buy">Super-Search</a> tool. This powerful feature provides a range of results tailored to your search terms, making it easy to discover private number plates that match your preferences.`,
        `If you're looking for the latest issue plates for your new car, these matches are displayed in the <a href="/buy">Newly listed</a> section of each word searched.`
      ]),
    ]
  },
  {
    key: 'Number One',
    faqs: [
      FaqBuilder.build('faq_1', 'Are Number 1 registrations expensive?', `Yes, 'Number 1' registrations are highly valuable due to their rarity and historical significance. These unique dateless registrations, are number plates with a 1 paired with one to three letters, are some of the most sought-after private plates on the market. With prestigious examples like S 1, which sold for £397,500, F 1 at £440,625, and 1 D at £352,411, it’s clear that 'Number 1' plates carry significant investment potential. Private collectors and enthusiasts see these plates as not only iconic but also as rare assets that continue to appreciate in value. For those looking to make a statement, 'Number 1' private plates are a premium choice that highlights exclusivity and style, reflecting a long-standing tradition of personal distinction.`),
      FaqBuilder.build('faq_2', 'What are the cheapest Number 1 registrations?', `If you results do not show in the collection on this page it likely means they are not currently offered for sale.  The best way to find your initials number 1 plate is to search for the exact registration in either our price comparison page or by entering it directly into our search bar. If the private number plate you want is currently unavailable, simply select “Notify,” and you’ll be alerted as soon as it comes on the market. Alternatively, explore a variety of available private number plates on our initials page.`),
      FaqBuilder.build('faq_3', 'How can I find my initials on a number plate with a 1?', `The best starting place is right here on the PlateX Number 1 page, which is updated daily with rare 1, 2, and 3-letter dateless Number 1 registrations offered for sale by various dealers across the market. These exclusive registrations often command a lofty price, so if you’d like to explore other options, try our initials page for a range of private plate combinations that might also suit your initials.`),
      FaqBuilder.build('faq_4', 'What is the most expensive private Number 1 plate?', `The value of a private number plate, especially the prestigious Number 1 registrations, is subjective, but two plates stand out: "F1" and "A1." The "F1" plate was purchased by entrepreneur Afzal Kahn in 2008 for £440,625, setting a record for a private number plate. Since then, Kahn has reportedly turned down offers as high as £10 million, highlighting its appeal and investment potential.</p><p>The "A1" plate, recognized as the first UK registration issued in 1903, holds unmatched historic value. Originally owned by Earl Russell, it was later transferred to Dunlop Holdings in 1970 for £2,500, with proceeds going to charity. Used for corporate promotions, it was sold in 2000 to Prince Jefri Bolkiah, the younger brother of the Sultan of Brunei, who placed it on a Bentley Azure. With its unique history and provenance, this iconic private number plate is unlikely to return to the market.`),
      FaqBuilder.build('faq_5', 'What are the cheapest Number 1 private registrations?', 'In terms of registrations featuring just the number "1" and initials, one way to achieve a similar look to the highly valued dateless registrations is by using current-style plates. For example, plates starting with "OO" followed by the year code "11" create the impression of a series number "0011," followed by three letters, such as "OO11 APD." As of this writing, "OO11 APD" is available as a new release from £799, whereas the dateless registration "11 APD" is priced at £20,030. To see these current-style plates and other great private registration options, check out our initials page.</p><p>If, however, you’re specifically looking for a traditional dateless Number 1 registration, you can find the most affordable options by sorting the listings by price, starting with the lowest. This allows you to see the current cheapest offerings on the market, and our price comparison service ensures you get the best deal on your ideal Number 1 registration.'),
    ]
  },
  {
    key: 'Sub £200',
    faqs: [
      FaqBuilder.build('faq_1', 'What are the cheapest options for private number plates?', [
        '<p>The most affordable private number plates often include dateless registrations from Northern Ireland, which are identifiable by the inclusion of an "I" or "Z" in the first three letters (e.g.,"AIZ 1234" or "GHI 5678"). These plates are especially popular due to their low cost and lack of age identifiers, making them suitable for all vehicles regardless of age.</p>'
      ]),

      FaqBuilder.build('faq_2', 'Can I get a private plate for under £200?', [
        '<p>Yes, you absolutely can! That’s why we created this page—to help you find the most affordable private plates from across the market. With PlateX, you can easily filter private plate options by price, ensuring you stay within budget, and even refine the results to include meaningful letters or numbers. Whether you’re searching for a personal plate with your initials, a special date, or lucky numbers, PlateX makes it easy to find a budget-friendly plate that suits your needs.</p>'
      ]),

      FaqBuilder.build('faq_3', 'Do cheaper private plates have any restrictions or drawbacks?', [
        '<p>If you choose a suffix, prefix, or current style private plate, you’ll be restricted by the year identifier included in the registration. This means you cannot display these plates on a vehicle that is older than the registration itself.</p>' +
        '<p>However, with dateless registrations or Northern Irish private plates, this restriction does not apply. These plates can be assigned to any vehicle, regardless of its age. The only drawback is that dateless and Northern Irish plates are often longer, typically featuring seven characters and occasionally six.</p>' +
        '<p>To find a private plate that suits your needs, you can use our filters to enter meaningful letters and numbers, making it easy to personalise even these more affordable options.</p>'
      ]),

      FaqBuilder.build('faq_4', 'Are there additional costs beyond the purchase price?', [
        '<p>At PlateX, we endeavour to display prices from dealers that include the £80 DVLA transfer charge. However, it’s always a good idea to confirm this when you are redirected to the dealer’s page to complete your checkout. Additionally, some dealers may charge for extras, such as administration fees or the cost of manufacturing the physical plates, so be sure to review the final details before purchasing your private plate.</p>'
      ]),

      FaqBuilder.build('faq_5', 'How do I transfer a cheap private plate to my vehicle?', [
        '<p>After purchasing your private plate, you’ll receive either a certificate of entitlement (V750) or a retention document (V778). You can assign the plate to your vehicle through the DVLA’s online service or by post, following the instructions provided. The process is straightforward and usually takes a few days to complete.</p>' +
        '<p>Many dealers also offer a fully managed transfer service, where they handle all the paperwork on your behalf for an additional fee. They can also supply you with the physical plates displaying your new registration, making the process even more convenient.</p>'
      ]),

      FaqBuilder.build('faq_6', 'Can I sell my affordable private plate in the future?', [
        '<p>Yes, you can sell your private plate at any time in the future. However, it’s important to note that affordable private plates—especially those purchased for under £200—are less likely to significantly appreciate in value. While some plates with unique or desirable combinations may fetch a higher price, lower-cost plates are typically better suited for personalisation rather than as an investment.</p>'
      ]),

      FaqBuilder.build('faq_7', 'Will a cheap private plate affect my insurance premiums?', [
        '<p>A private plate, whether cheap or expensive, typically does not impact your insurance premiums. However, it’s crucial to inform your insurer about the new registration to ensure your policy details are accurate and up to date. Failure to do so could lead to issues with claims or renewals.</p>' +
        '<p>As a friendly reminder, don’t forget to update other services linked to your vehicle\'s registration, such as residents\' parking permits, congestion charge Auto Pay, and any subscriptions or accounts that use your old registration. Keeping these details current will save you time and avoid potential fines or service interruptions.</p>'
      ]),

      FaqBuilder.build('faq_8', 'Are there financing options available for cheap private plates?', [
        '<p>While financing is typically offered for higher-priced private plates, there are dealers who provide flexible payment options for affordable plates. When you find your ideal cheap private plate, you can use PlateX\'s free price comparison service to ensure you\'re getting the best deal. Additionally, our platform allows you to filter for dealers that offer finance or payment options like Klarna, enabling you to split the cost into manageable payments. This makes securing your perfect plate even easier and more affordable.</p>'
      ]),

      FaqBuilder.build('faq_9', 'How can I ensure the private plate I choose is legal?', [
        '<p>To ensure your private plate complies with the law, it must adhere to DVLA regulations regarding formatting, spacing, and character style. Legal plates must use the standard UK font, with correctly spaced letters and numbers, and should not include decorative symbols or modifications that make the plate difficult to read or misleading.</p>' +
        '<p>For example:</p>' +
        '<ul>' +
        '<li>Spacing: "AB12 CDE" is legal, but "AB12CDE" or "A B12CDE" is not.</li>' +
        '<li>Font: Plates must use the prescribed font style; stylised or italic fonts are prohibited.</li>' +
        '</ul>' +
        '<p>Additionally, plates must display the BS AU 145e standard mark, confirming they meet reflective and durability requirements. When purchasing your personal plate, always ensure the dealer follows these guidelines and supplies plates that meet legal standards.</p>' +
        '<p>If you\'re unsure, PlateX helps you find reputable dealers to ensure your private plate is fully compliant with UK law.</p>'
      ]),

      FaqBuilder.build('faq_10', 'Where can I find cheap private plates for sale?', [
        '<p>You can find cheap private plates through several sources:</p>' +
        '<ul>' +
        '<li>The DVLA, which offers affordable plates starting from just £250 (including the £80 assignment fee).</li>' +
        '<li>Over 40 private dealers, who list a wide range of plates with various styles and combinations.</li>' +
        '<li>eBay, where some private plates are available for sale or auction.</li>' +
        '</ul>' +
        '<p>However, the best place to search for cheap private plates is PlateX, where all registrations offered by the DVLA and over 40 dealers are displayed in one place. Our platform provides the best search facility, allowing you to filter by price, style, and meaningful combinations to find your ideal plate quickly and easily.</p>' +
        '<p>While eBay may have plates for sale, these are often listed at a premium to cover commission and listing fees. To ensure you’re getting the best deal, always use the PlateX comparison service to check if the same plate is available at a lower price elsewhere.</p>'
      ])
    ]
  },
];

const GlobalFaqs = {
  AllFaqs: allFaqs,
  GetFaqsByKey(key: string): InfoDropdown[] {
    const faqGroup = allFaqs.find(f => f.key === key);
    return faqGroup ? faqGroup.faqs : [];
  }
}

export default GlobalFaqs;
