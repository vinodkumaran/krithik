import { Link } from 'react-router-dom';
import { Car, Check, ChevronLeft, Clock, MapPin, MessageCircle, Phone, User } from 'lucide-react';
import Header from '../../components/Header';
import { useSeo } from '../../utils/seo';

const PATH = '/blog/itineraries/palani-to-kodaikanal-3-days-2-nights-itinerary';
const TITLE = 'Palani to Kodaikanal: 3 Days / 2 Nights Itinerary | Krithik Tours & Travels';
const DESCRIPTION =
  'Day-by-day Palani to Kodaikanal itinerary for 3 days and 2 nights: temple darshan, ghat drive, lake, Pillar Rocks, and Guna Cave. Sedan or Innova with driver. Call +91 8925001292.';
const IMAGE = '/palani-kodaikanal-3d2n-og.webp';
const POSTER = '/palani-kodaikanal-3d2n-poster.webp';
const PUBLISHED = '2026-12-16';
const CANONICAL = `https://www.krithiktoursandtravels.com${PATH}`;
const PHONE_HREF = 'tel:+918925001292';
const PHONE_LABEL = '+91 89250 01292';
const WHATSAPP_HREF = `https://wa.me/918925001292?text=${encodeURIComponent(
  'Hi, I would like to book the Palani to Kodaikanal 3 days 2 nights itinerary.'
)}`;

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
  { name: 'Palani to Kodaikanal 3 Days / 2 Nights', path: PATH },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Palani to Kodaikanal: 3 Days / 2 Nights Itinerary',
  description: DESCRIPTION,
  image: `https://www.krithiktoursandtravels.com${IMAGE}`,
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  author: {
    '@type': 'Organization',
    name: 'Krithik Tours & Travels',
    url: 'https://www.krithiktoursandtravels.com/',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Krithik Tours & Travels',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.krithiktoursandtravels.com/krithik_travels_logo.png',
    },
  },
  mainEntityOfPage: { '@type': 'WebPage', '@id': CANONICAL },
};

const touristTripSchema = {
  '@context': 'https://schema.org',
  '@type': 'TouristTrip',
  name: 'Palani to Kodaikanal – 3 Days / 2 Nights',
  description:
    'A 3 day, 2 night trip from Palani Railway Junction to Kodaikanal and back, with Murugan temple darshan, a ghat drive, and Kodaikanal sightseeing. Travel is by luxury sedan or Innova with a driver. Toll charges are included.',
  image: `https://www.krithiktoursandtravels.com${IMAGE}`,
  touristType: 'Sightseeing',
  provider: {
    '@type': 'TravelAgency',
    name: 'Krithik Tours & Travels',
    telephone: '+918925001292',
    url: 'https://www.krithiktoursandtravels.com/',
  },
  itinerary: {
    '@type': 'ItemList',
    numberOfItems: 3,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Day 1 – Palani & Kodaikanal',
        item: {
          '@type': 'TouristTrip',
          name: 'Day 1 – Palani & Kodaikanal',
          description:
            '10:30 AM pickup at Palani Railway Junction; 11:30 AM Palani Murugan Temple darshan; 1:30 PM lunch in Palani; 3:00 PM scenic ghat drive to Kodaikanal; 6:30 PM hotel check-in and stay.',
        },
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Day 2 – Kodaikanal Sightseeing',
        item: {
          '@type': 'TouristTrip',
          name: 'Day 2 – Kodaikanal Sightseeing',
          description:
            "9:00 AM Kodaikanal Lake and boating; 11:00 AM Coaker's Walk; 1:00 PM lunch; 2:30 PM Bryant Park; 4:00 PM Pillar Rocks.",
        },
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Day 3 – Guna Cave & Return',
        item: {
          '@type': 'TouristTrip',
          name: 'Day 3 – Guna Cave & Return',
          description:
            '8:30 AM Guna Cave; 10:00 AM Pine Forest; 11:00 AM Moir Point; 12:00 PM Upper Lake View; 1:00 PM lunch and checkout; 6:00 PM drop at Palani, Kodai Road, or Dindigul railway junction.',
        },
      },
    ],
  },
};

const additionalSchemas = [articleSchema, touristTripSchema];

const days = [
  {
    id: 'day-1',
    label: 'Day 1',
    title: 'Palani & Kodaikanal',
    stops: [
      {
        time: '10:30 AM',
        place: 'Pickup at Palani Railway Junction',
        detail:
          'The trip starts here. Your driver meets you at Palani Railway Junction.',
      },
      {
        time: '11:30 AM',
        place: 'Palani Murugan Temple darshan',
        detail:
          'This stop is for darshan at the hill shrine of Lord Murugan in Palani, one of his six abodes. It sits above the town and is the main pilgrimage visit of the morning.',
      },
      {
        time: '1:30 PM',
        place: 'Lunch in Palani',
        detail: 'A lunch break in Palani before the climb. The itinerary does not name a restaurant.',
      },
      {
        time: '3:00 PM',
        place: 'Scenic ghat drive to Kodaikanal',
        detail:
          'The afternoon is the drive from Palani up the ghat road into the hills. The route winds through forest with views back over the plains.',
      },
      {
        time: '6:30 PM',
        place: 'Hotel check-in & stay',
        detail:
          'Arrive in Kodaikanal, check in, and stay the night. The itinerary includes an overnight stay and does not name the hotel.',
      },
    ],
  },
  {
    id: 'day-2',
    label: 'Day 2',
    title: 'Kodaikanal Sightseeing',
    stops: [
      {
        time: '9:00 AM',
        place: 'Kodaikanal Lake & boating',
        detail:
          'The morning is at the lake in the centre of town, with time for a boat ride. It is the easiest place to start a Kodaikanal day.',
      },
      {
        time: "11:00 AM",
        place: "Coaker's Walk",
        detail:
          'A paved walk along the ridge above town. On a clear day the plains spread out below; mist often sits in the valley.',
      },
      {
        time: '1:00 PM',
        place: 'Lunch',
        detail: 'A midday break for lunch in Kodaikanal. No restaurant is named on this plan.',
      },
      {
        time: '2:30 PM',
        place: 'Bryant Park',
        detail:
          'The landscaped garden beside the lake, with lawns and flower beds. A calm stop after lunch before the drive out to the rocks.',
      },
      {
        time: '4:00 PM',
        place: 'Pillar Rocks',
        detail:
          'A viewpoint on the western side of Kodaikanal, where tall rock columns stand above a wooded valley. The posted time is late afternoon.',
      },
    ],
  },
  {
    id: 'day-3',
    label: 'Day 3',
    title: 'Guna Cave & Return',
    stops: [
      {
        time: '8:30 AM',
        place: 'Guna Cave',
        detail:
          'Also called Devil’s Kitchen, this is a deep cleft in the hills outside town. The visit is the view from the lookout, which is the first stop of the morning.',
      },
      {
        time: '10:00 AM',
        place: 'Pine Forest',
        detail: 'A grove of tall pines and an easy walk under the trees. It is a short, quiet stop for photographs.',
      },
      {
        time: '11:00 AM',
        place: 'Moir Point',
        detail: 'A roadside viewpoint west of town, looking out over the valley on the way back from the forest.',
      },
      {
        time: '12:00 PM',
        place: 'Upper Lake View',
        detail: 'A higher lookout back toward Kodaikanal Lake and the town, before lunch and the drive down.',
      },
      {
        time: '1:00 PM',
        place: 'Lunch & checkout',
        detail: 'Lunch, then checkout from the hotel. The return drive starts after this.',
      },
      {
        time: '6:00 PM',
        place: 'Drop at railway junction (Palani / Kodai Road / Dindigul)',
        detail:
          'The day ends with a drop at Palani, Kodai Road, or Dindigul railway junction. Say which station you need when you book.',
      },
    ],
  },
];

const included = [
  {
    icon: Car,
    title: 'Luxury sedan or Innova',
    detail: 'The trip runs in a luxury sedan or an Innova, as listed on the itinerary.',
  },
  {
    icon: User,
    title: 'Driver',
    detail: 'A driver is with the vehicle for the pickup, the sightseeing, and the return drop.',
  },
  {
    icon: Check,
    title: 'Toll charges included',
    detail: 'Toll charges on the route are included. Ask about anything else you want covered when you call.',
  },
];

export default function PalaniKodaikanalItinerary() {
  useSeo({
    path: PATH,
    title: TITLE,
    description: DESCRIPTION,
    image: IMAGE,
    breadcrumbs,
    ogType: 'article',
    publishedTime: PUBLISHED,
    additionalSchemas,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <section className="relative h-72 sm:h-[420px] md:h-[520px] overflow-hidden">
        <img
          src="/palani-kodaikanal-3d2n-hero.webp"
          alt="Forested mountain cliffs on the Palani to Kodaikanal itinerary poster"
          width={1600}
          height={741}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 md:p-12 text-white">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 text-sm font-medium mb-3 transition-colors"
          >
            <ChevronLeft size={16} /> Back to Blog
          </Link>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-teal-600 text-white text-xs font-bold px-3 py-1 rounded-full">Itineraries</span>
            <span className="bg-white/20 text-white text-xs font-medium px-3 py-1 rounded-full">3 Days / 2 Nights</span>
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight max-w-4xl">
            Palani to Kodaikanal: 3 Days / 2 Nights Itinerary
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-sm text-gray-200">
            <span className="flex items-center gap-1"><Clock size={14} /> 6 min read</span>
            <span>December 16, 2026</span>
            <span className="flex items-center gap-1"><MapPin size={14} /> Palani to Kodaikanal</span>
          </div>
        </div>
      </section>

      <article className="container mx-auto px-4 py-8 sm:py-12 max-w-3xl">
        <nav className="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-teal-700">Home</Link>
          <span aria-hidden="true"> &rsaquo; </span>
          <Link to="/blog" className="hover:text-teal-700">Blog</Link>
          <span aria-hidden="true"> &rsaquo; </span>
          <span className="text-gray-700">Palani to Kodaikanal</span>
        </nav>

        <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
          This is Krithik Tours & Travels’ 3 day, 2 night plan from Palani to Kodaikanal. It starts with a pickup at Palani Railway Junction, leaves the morning for darshan at the Murugan temple, uses the afternoon for the ghat drive, and ends on day 3 with a drop at a railway junction.
        </p>
        <p className="text-gray-700 text-base sm:text-lg leading-relaxed mt-4">
          The times below are the ones on the itinerary. They keep the temple visit, the drive, and each sightseeing stop in a clear order.
        </p>

        <figure className="my-8">
          <img
            src={POSTER}
            alt="Palani to Kodaikanal 3 days 2 nights itinerary poster from Krithik Tours and Travels"
            width={1080}
            height={1920}
            loading="lazy"
            className="mx-auto w-full max-w-sm rounded-2xl shadow-lg"
          />
          <figcaption className="text-sm text-gray-500 text-center mt-3">
            The Palani to Kodaikanal itinerary poster
          </figcaption>
        </figure>

        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 border-b-2 border-teal-200 pb-2">
          Day-by-day itinerary
        </h2>

        {days.map((day) => (
          <section key={day.id} aria-labelledby={day.id} className="mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-flex items-center rounded-full bg-teal-600 text-white text-xs font-bold px-3 py-1">
                {day.label}
              </span>
              <h3 id={day.id} className="text-xl sm:text-2xl font-bold text-gray-800">
                {day.title}
              </h3>
            </div>
            <ol className="relative border-l-2 border-teal-200 ml-3 space-y-6">
              {day.stops.map((stop) => (
                <li key={`${day.id}-${stop.time}`} className="relative pl-6">
                  <span
                    className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-amber-400 ring-4 ring-gray-50"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-bold text-teal-800">{stop.time}</p>
                  <p className="text-base font-semibold text-gray-900 leading-snug">{stop.place}</p>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{stop.detail}</p>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3 border-b-2 border-teal-200 pb-2">
          What is included
        </h2>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-5">
          The poster lists the vehicle, the driver, and tolls. Hotel check-in and lunch appear as stops in the days above. Confirm what your booking covers for the stay and meals when you call, so there is nothing to guess later.
        </p>
        <ul className="grid gap-4 sm:grid-cols-3 mb-10">
          {included.map((item) => (
            <li key={item.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <item.icon className="text-teal-600 mb-3" size={22} aria-hidden="true" />
              <p className="font-bold text-gray-800 text-sm">{item.title}</p>
              <p className="text-gray-600 text-sm mt-1 leading-relaxed">{item.detail}</p>
            </li>
          ))}
        </ul>

        <section className="bg-gradient-to-br from-teal-600 to-green-700 text-white rounded-2xl p-6 sm:p-8 text-center shadow-xl">
          <h2 className="text-2xl font-bold mb-2">Book this itinerary</h2>
          <p className="text-teal-50 mb-6 text-sm sm:text-base">
            Call or WhatsApp Krithik Tours & Travels with your travel date and the railway junction you need for the drop.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 bg-white text-teal-800 font-bold px-6 py-3 rounded-full hover:bg-teal-50 transition-colors shadow"
            >
              <Phone size={18} aria-hidden="true" />
              Call {PHONE_LABEL}
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-full hover:bg-[#20BA5A] transition-colors shadow"
            >
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </section>

        <section className="mt-12 bg-white rounded-2xl p-6 sm:p-8 shadow border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4">You might also like</h2>
          <div className="space-y-3">
            <Link to="/blog/hill-stations/kodaikanal-travel-guide" className="block text-teal-700 hover:text-teal-800 font-medium hover:underline">
              Kodaikanal Travel Guide: Best Hill Station in Tamil Nadu
            </Link>
            <Link to="/blog/itineraries/kodaikanal-3-days-2-nights-itinerary" className="block text-teal-700 hover:text-teal-800 font-medium hover:underline">
              Kodaikanal 3 Days 2 Nights Itinerary: The Perfect Weekend Trip
            </Link>
            <Link to="/blog/palani-temple-history" className="block text-teal-700 hover:text-teal-800 font-medium hover:underline">
              Palani Temple: 100 Years of History, Devotion & Sacred Heritage
            </Link>
            <Link to="/kodaikanal-2-day-sightseeing-itinerary" className="block text-teal-700 hover:text-teal-800 font-medium hover:underline">
              Kodaikanal sightseeing packages
            </Link>
          </div>
        </section>

        <div className="mt-10 mb-4 text-center">
          <Link to="/blog" className="inline-flex items-center gap-2 text-teal-700 hover:text-teal-800 font-semibold transition-colors">
            <ChevronLeft size={18} /> Back to Blog
          </Link>
        </div>
      </article>
    </div>
  );
}
