import { Link } from 'react-router-dom';
import { BadgeCheck, Car, ChevronLeft, Clock, MapPin, MessageCircle, Phone, User } from 'lucide-react';
import Header from '../../components/Header';
import { useSeo } from '../../utils/seo';

const PAGE_PATH = '/blog/palani-to-kodaikanal-tour';
const CANONICAL = 'https://www.krithiktoursandtravels.com/blog/palani-to-kodaikanal-tour';
const PAGE_TITLE = 'Palani to Kodaikanal Tour – 3 Days / 2 Nights Itinerary | Krithik Tours & Travels';
const H1 = 'Palani to Kodaikanal Tour – 3 Days / 2 Nights Itinerary';
const PAGE_DESCRIPTION =
  'Day-by-day Palani to Kodaikanal tour: 3 days and 2 nights with Murugan temple darshan, the ghat drive, lake boating, Coaker\'s Walk and Pillar Rocks. Sedan or Innova with driver; tolls included.';
const HERO_ALT = 'Pillar Rocks rising through mist in the forested hills of Kodaikanal, Tamil Nadu';
const PHONE_HREF = 'tel:+918925001292';
const WHATSAPP_HREF =
  'https://web.whatsapp.com/send?phone=918925001292&text=' +
  encodeURIComponent('Hi, I would like to book the Palani to Kodaikanal 3 Days / 2 Nights tour');

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
  { name: 'Palani to Kodaikanal Tour', path: PAGE_PATH },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: H1,
  description: PAGE_DESCRIPTION,
  image: ['https://www.krithiktoursandtravels.com/blog/palani-kodaikanal/hero-og.jpg'],
  datePublished: '2026-12-16',
  dateModified: '2026-12-16',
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
  name: 'Palani to Kodaikanal Tour – 3 Days / 2 Nights',
  description: PAGE_DESCRIPTION,
  touristType: 'Pilgrimage and hill-station travellers',
  provider: {
    '@type': 'TravelAgency',
    name: 'Krithik Tours & Travels',
    telephone: '+918925001292',
    url: 'https://www.krithiktoursandtravels.com/',
  },
  subjectOf: { '@type': 'WebPage', '@id': CANONICAL },
  itinerary: {
    '@type': 'ItemList',
    numberOfItems: 3,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Day 1 – Palani & Kodaikanal',
        description:
          '10:30 AM pickup at Palani Railway Junction. 11:30 AM Palani Murugan Temple darshan. 1:30 PM lunch in Palani. 3:00 PM scenic ghat drive to Kodaikanal. 6:30 PM hotel check-in and stay.',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Day 2 – Kodaikanal Sightseeing',
        description:
          "9:00 AM Kodaikanal Lake and boating. 11:00 AM Coaker's Walk. 1:00 PM lunch. 2:30 PM Bryant Park. 4:00 PM Pillar Rocks.",
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Day 3 – Guna Cave & Return',
        description:
          '8:30 AM Guna Cave. 10:00 AM Pine Forest. 11:00 AM Moir Point. 12:00 PM Upper Lake View. 1:00 PM lunch and checkout. 6:00 PM drop at a railway junction (Palani, Kodai Road, or Dindigul).',
      },
    ],
  },
};

const additionalSchemas = [articleSchema, touristTripSchema];

type Photo = {
  name: string;
  alt: string;
  width: number;
  height: number;
  credit: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

const photos: Record<'hero' | 'day1' | 'day2' | 'day3', Photo> = {
  hero: {
    name: 'hero',
    alt: HERO_ALT,
    width: 1600,
    height: 1068,
    credit: 'Pillar Rocks, Kodaikanal',
    author: 'Dhanil K',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pillar_Rocks_in_Kodaikanal.jpg',
  },
  day1: {
    name: 'day1',
    alt: 'Palani Murugan Temple on Sivagiri hill, with the temple gopuram at the summit and the winch track climbing the hill',
    width: 1600,
    height: 900,
    credit: 'Palani Murugan Temple',
    author: 'Spsarvana',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Palani_Murugan_Hill_Temple.jpg',
  },
  day2: {
    name: 'day2',
    alt: 'A covered rowboat with passengers on Kodaikanal Lake, with pedal boats and the town shore behind',
    width: 1600,
    height: 1200,
    credit: 'Boating on Kodaikanal Lake',
    author: 'Ranjithsiji',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kodaikanal_Lake_Boating.JPG',
  },
  day3: {
    name: 'day3',
    alt: 'Visitors walking among tall pine trunks in the pine forest at Kodaikanal',
    width: 1600,
    height: 1066,
    credit: 'Pine forest, Kodaikanal',
    author: 'KARTY JazZ',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pine_Forest_in_Kodaikanal.jpg',
  },
};

const WIDTHS = [640, 1024, 1600] as const;

function TourPhoto({
  photo,
  sizes,
  priority = false,
  className = '',
}: {
  photo: Photo;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const srcSet = WIDTHS.map((w) => `/blog/palani-kodaikanal/${photo.name}-${w}.webp ${w}w`).join(', ');
  return (
    <img
      src={`/blog/palani-kodaikanal/${photo.name}-1024.webp`}
      srcSet={srcSet}
      sizes={sizes}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      className={className}
    />
  );
}

const days = [
  {
    id: 'day-1',
    label: 'Day 1',
    title: 'Palani & Kodaikanal',
    photo: photos.day1,
    stops: [
      {
        time: '10:30 AM',
        place: 'Pickup at Palani Railway Junction',
        text: 'The tour starts at Palani railway station. Your driver meets you at the junction.',
      },
      {
        time: '11:30 AM',
        place: 'Palani Murugan Temple darshan',
        text: 'Darshan at the hilltop Arulmigu Dhandayuthapani Swamy Temple on Sivagiri, one of the six abodes of Lord Murugan above the town.',
      },
      {
        time: '1:30 PM',
        place: 'Lunch in Palani',
        text: 'A lunch stop in Palani town before the drive into the hills.',
      },
      {
        time: '3:00 PM',
        place: 'Scenic ghat drive to Kodaikanal',
        text: 'The road leaves the plains and climbs through the forested Palani Hills into Kodaikanal.',
      },
      {
        time: '6:30 PM',
        place: 'Hotel check-in & stay',
        text: 'Check in and stay the night in Kodaikanal. The hotel is confirmed when you book.',
      },
    ],
  },
  {
    id: 'day-2',
    label: 'Day 2',
    title: 'Kodaikanal Sightseeing',
    photo: photos.day2,
    stops: [
      {
        time: '9:00 AM',
        place: 'Kodaikanal Lake & boating',
        text: 'The morning is at the lake in the centre of town, including a boat ride.',
      },
      {
        time: "11:00 AM",
        place: "Coaker's Walk",
        text: 'A paved ridge walk on the southern edge of town, with a long view over the plains when the mist lifts.',
      },
      {
        time: '1:00 PM',
        place: 'Lunch',
        text: 'A midday meal break in Kodaikanal.',
      },
      {
        time: '2:30 PM',
        place: 'Bryant Park',
        text: 'A public garden beside the lake, with lawns, flower beds and mature trees.',
      },
      {
        time: '4:00 PM',
        place: 'Pillar Rocks',
        text: 'Three tall rock pillars on the western side of Kodaikanal, seen from the viewpoint above the forested slope.',
      },
    ],
  },
  {
    id: 'day-3',
    label: 'Day 3',
    title: 'Guna Cave & Return',
    photo: photos.day3,
    stops: [
      {
        time: '8:30 AM',
        place: 'Guna Cave',
        text: 'A deep rock cleft near Pillar Rocks, also called Devil\'s Kitchen, and widely known from the Tamil film Guna. The drop is steep, so visitors stay at the railed viewing area.',
      },
      {
        time: '10:00 AM',
        place: 'Pine Forest',
        text: 'A stand of tall pines on the slopes above town, with time for a short walk under the trees.',
      },
      {
        time: '11:00 AM',
        place: 'Moir Point',
        text: 'A roadside viewpoint in the hills, named after Sir Thomas Moir, looking out over the slopes.',
      },
      {
        time: '12:00 PM',
        place: 'Upper Lake View',
        text: 'A lookout above the town with a view down onto Kodaikanal Lake.',
      },
      {
        time: '1:00 PM',
        place: 'Lunch & checkout',
        text: 'Lunch, then check out of the hotel.',
      },
      {
        time: '6:00 PM',
        place: 'Drop at railway junction',
        text: 'The driver drops you at Palani, Kodai Road, or Dindigul railway junction.',
      },
    ],
  },
];

const included = [
  { icon: Car, title: 'Luxury sedan or Innova', text: 'Travel is by luxury sedan or Innova, as printed on the tour card.' },
  { icon: User, title: 'Driver', text: 'A driver is with the vehicle for the three days.' },
  { icon: BadgeCheck, title: 'Toll charges included', text: 'Toll charges on the route are included.' },
];

function BookButtons() {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-bold';
  return (
    <>
      <a href={PHONE_HREF} className={`${base} bg-white text-green-700 shadow hover:bg-green-50`}>
        <Phone size={18} aria-hidden="true" />
        Call +91 8925001292
      </a>
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} bg-[#25D366] text-white shadow hover:bg-[#20BA5A]`}
      >
        <MessageCircle size={18} aria-hidden="true" />
        WhatsApp
      </a>
    </>
  );
}

export default function PalaniToKodaikanalTour() {
  useSeo({
    path: PAGE_PATH,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    image: '/blog/palani-kodaikanal/hero-og.jpg',
    imageAlt: HERO_ALT,
    ogType: 'article',
    publishedTime: '2026-12-16',
    breadcrumbs,
    additionalSchemas,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <section className="relative h-72 overflow-hidden sm:h-96 md:h-[32rem]">
        <TourPhoto
          photo={photos.hero}
          sizes="100vw"
          priority
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" />
        <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6 md:p-12">
          <div className="mx-auto max-w-4xl">
            <Link
              to="/blog"
              className="mb-3 inline-flex items-center gap-1 text-sm font-medium text-amber-200 hover:text-white"
            >
              <ChevronLeft size={16} aria-hidden="true" /> Back to Blog
            </Link>
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-teal-600 px-3 py-1 text-xs font-bold">Itineraries</span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium">3 Days / 2 Nights</span>
            </div>
            <h1 className="max-w-4xl text-2xl font-bold leading-tight sm:text-3xl md:text-5xl">{H1}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-200">
              <span className="inline-flex items-center gap-1">
                <Clock size={14} aria-hidden="true" /> 6 min read
              </span>
              <span>December 16, 2026</span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={14} aria-hidden="true" /> Palani to Kodaikanal
              </span>
            </div>
          </div>
        </div>
      </section>

      <article className="container mx-auto max-w-4xl px-4 py-8 md:py-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500">
          <Link to="/" className="hover:text-teal-700">Home</Link>
          <span aria-hidden="true"> › </span>
          <Link to="/blog" className="hover:text-teal-700">Blog</Link>
          <span aria-hidden="true"> › </span>
          <span className="font-medium text-gray-700">Palani to Kodaikanal Tour</span>
        </nav>

        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_240px]">
          <div>
            <p className="text-lg leading-relaxed text-gray-700">
              This Palani to Kodaikanal tour runs for <strong>3 days and 2 nights</strong>. It starts with a morning pickup at Palani Railway Junction, takes in darshan at the Murugan temple, then climbs the ghat road to Kodaikanal for two nights. The times and places below are the ones on Krithik Tours &amp; Travels&apos; itinerary card.
            </p>
            <p className="mt-4 leading-relaxed text-gray-700">
              You travel in a <strong>luxury sedan or Innova with a driver</strong>. <strong>Toll charges are included.</strong> The fare, the hotel, and where you eat are confirmed when you book.
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {included.map((item) => (
                <li key={item.title} className="rounded-2xl border border-teal-100 bg-white p-4 shadow-sm">
                  <item.icon className="mb-2 text-teal-600" size={22} aria-hidden="true" />
                  <p className="font-bold text-gray-800">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <figure className="mx-auto w-full max-w-[240px]">
            <img
              src="/blog/palani-kodaikanal/poster-720.webp"
              srcSet="/blog/palani-kodaikanal/poster-480.webp 480w, /blog/palani-kodaikanal/poster-720.webp 720w, /blog/palani-kodaikanal/poster-960.webp 960w"
              sizes="240px"
              alt="Krithik Tours itinerary poster for the Palani to Kodaikanal 3 days 2 nights tour, with the day-by-day times, a luxury sedan or Innova with driver, tolls included, and the booking number 892 500 1292"
              width={960}
              height={1706}
              loading="lazy"
              decoding="async"
              className="w-full rounded-2xl shadow-lg"
            />
            <figcaption className="mt-2 text-center text-xs text-gray-500">The tour card this page follows</figcaption>
          </figure>
        </div>

        <h2 className="mb-6 mt-12 border-b-2 border-teal-200 pb-2 text-2xl font-bold text-gray-800 md:text-3xl">
          Day-by-day itinerary
        </h2>

        <div className="space-y-10">
          {days.map((day) => (
            <section key={day.id} id={day.id} aria-labelledby={`${day.id}-title`} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow">
              <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
                <TourPhoto
                  photo={day.photo}
                  sizes="(min-width: 896px) 896px, 100vw"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-6">
                <p className="text-sm font-bold uppercase tracking-wide text-teal-700">{day.label}</p>
                <h3 id={`${day.id}-title`} className="text-xl font-bold text-gray-900 sm:text-2xl">
                  {day.title}
                </h3>
                <ol className="mt-5">
                  {day.stops.map((stop, index) => (
                    <li
                      key={stop.time}
                      className={`relative border-l-2 border-teal-200 pl-6 ${index === day.stops.length - 1 ? 'pb-1' : 'pb-6'}`}
                    >
                      <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-white bg-amber-400 shadow" aria-hidden="true" />
                      <p className="text-sm font-bold text-teal-800">
                        <time>{stop.time}</time>
                      </p>
                      <p className="font-semibold text-gray-900">{stop.place}</p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">{stop.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          ))}
        </div>

        <section className="mt-12 rounded-2xl bg-gradient-to-br from-green-600 to-teal-600 p-6 text-white shadow-xl sm:p-8" aria-labelledby="book-heading">
          <h2 id="book-heading" className="text-2xl font-bold">Book this Palani to Kodaikanal tour</h2>
          <p className="mt-2 max-w-2xl text-green-50">
            Call or message Krithik Tours &amp; Travels to hold the luxury sedan or Innova with driver. Toll charges are included. Ask about the hotel and meals when you book — they are not priced on the itinerary card.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <BookButtons />
          </div>
          <p className="mt-4 text-sm text-green-100">
            Phone <a href={PHONE_HREF} className="font-bold text-white underline">+91 8925001292</a>
          </p>
        </section>

        <section className="mt-10" aria-labelledby="credits-heading">
          <h2 id="credits-heading" className="text-lg font-bold text-gray-800">Photo credits</h2>
          <ul className="mt-3 space-y-2 text-sm text-gray-600">
            {Object.values(photos).map((photo) => (
              <li key={photo.sourceUrl}>
                {photo.credit}. Photo by {photo.author} on{' '}
                <a href={photo.sourceUrl} className="text-teal-700 underline hover:text-teal-800" rel="noopener noreferrer">
                  Wikimedia Commons
                </a>
                ,{' '}
                <a href={photo.licenseUrl} className="text-teal-700 underline hover:text-teal-800" rel="noopener noreferrer">
                  {photo.license}
                </a>
                . Resized and converted to WebP.
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800">More from the blog</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <Link to="/blog/hill-stations/kodaikanal-travel-guide" className="font-medium text-teal-700 hover:underline">
                Kodaikanal travel guide
              </Link>
            </li>
            <li>
              <Link to="/blog/palani-temple-history" className="font-medium text-teal-700 hover:underline">
                Palani Temple history
              </Link>
            </li>
            <li>
              <Link to="/blog/itineraries/kodaikanal-3-days-2-nights-itinerary" className="font-medium text-teal-700 hover:underline">
                Another Kodaikanal 3 days / 2 nights outline
              </Link>
            </li>
          </ul>
        </section>
      </article>

      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-4 z-50 inline-flex rounded-full bg-[#25D366] p-4 text-white shadow-2xl transition-transform hover:scale-110 hover:bg-[#20BA5A] md:bottom-8 md:right-8"
        aria-label="Chat on WhatsApp about the Palani to Kodaikanal tour"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
