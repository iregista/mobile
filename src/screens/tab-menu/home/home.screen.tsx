import React, {useState} from 'react';
import {FlatList, View} from 'react-native';
import {useThemeColorsHooks} from "../../../hooks/useThemeColors.hooks.tsx";
import globalStyle from "../../../assets/styles/global.style.tsx";
import HeaderComponent from "./components/header.component.tsx";
import {useNavigation} from "@react-navigation/core";
import HomeEventSearchComponent from "./components/home-event-search.component.tsx";
import CategoriesComponent from "./components/categories-event.component.tsx";
import FeaturedEventsComponent from "./components/featured-event.component.tsx";
import PopularEventsComponent from "./components/populars-event.component.tsx";
import ExploreEventsComponent from "./components/explore-event.component.tsx";
import DontMissEventsComponent from "./components/dont-miss-me-event.component.tsx";
import RecommendedEventsComponent from "./components/recommended-event.component.tsx";
import TopEventComponent from "./components/top-event.component.tsx";
import {HomeStyles} from "./home.style.tsx";
import HomeWelcomeComponent from "./components/home-welcome.component.tsx";


const categories: any = [
    {label: "Tout", icon: "ri-apps-line"},
    {label: "Concert", icon: "ri-bubble-chart-line"},
    {label: "Conférence", icon: "ri-customer-service-2-line"},
    {label: "Formation", icon: "ri-book-ai-line"},
    {label: "Wébinar", icon: "ri-scroll-to-bottom-line"}
];

const upcomingEvents = [
    {
        id: '1',
        title: 'AI & Future Tech Summit',
        date: '10–12 Dec 2024',
        location: 'San Francisco, USA',
        tag: 'Conference',
        status: 'Register',
        image: require('@assets/images/upcoming.jpg'),
    },
    {
        id: '2',
        title: 'Global Startup Meetup',
        date: '18 Jan 2025',
        location: 'Dubai, UAE',
        tag: 'Business',
        status: 'Join Now',
        image: require('@assets/images/upcoming.jpg'),
    },
    {
        id: '3',
        title: 'World Education Forum',
        date: '05–07 Feb 2025',
        location: 'London, UK',
        tag: 'Education',
        status: 'Apply Now',
        image: require('@assets/images/upcoming.jpg'),
    },
    {
        id: '4',
        title: 'International Jazz Night',
        date: '22 Mar 2025',
        location: 'New Orleans, USA',
        tag: 'Music',
        status: 'Member Joined',
        image: require('@assets/images/upcoming.jpg'),
    },
];

const recommendedEvents = [
    {
        id: '1',
        title: 'Startup Networking Night',
        date: '12 Apr 2025',
        location: 'Nairobi, Kenya',
        tag: 'Business',
        status: 'Join Now',
        image: require('@assets/images/recommended.jpg'),
    },
    {
        id: '2',
        title: 'Digital Marketing Workshop',
        date: '25 Apr 2025',
        location: 'Cape Town, South Africa',
        tag: 'Education',
        status: 'Register',
        image: require('@assets/images/recommended.jpg'),
    },
    {
        id: '3',
        title: 'Indie Music Jam',
        date: '03 May 2025',
        location: 'Barcelona, Spain',
        tag: 'Music',
        status: 'Member Joined',
        image: require('@assets/images/recommended.jpg'),
    },
    {
        id: '4',
        title: 'Photography Masterclass',
        date: '15 May 2025',
        location: 'Rome, Italy',
        tag: 'Workshop',
        status: 'Apply Now',
        image: require('@assets/images/recommended.jpg'),
    },
];

const popularEvents = [
    {
        id: '1',
        title: 'Summer Music Festival',
        desc: '',
        date: '05–07 Jul 2024',
        location: 'Paris, France',
        tag: 'Music',
        status: 'Join Now',
        image: require('@assets/images/4.jpg'),
    },
    {
        id: '2',
        title: 'Tech Conference 2024',
        desc: '',
        date: '15–17 Sep 2024',
        location: 'Berlin, Germany',
        tag: 'Conference',
        status: 'Register',
        image: require('@assets/images/5.jpg'),
    },
    {
        id: '3',
        title: 'International Art Expo',
        desc: '',
        date: '02–05 Oct 2024',
        location: 'New York, USA',
        tag: 'Exhibition',
        status: 'Member Joined',
        image: require('@assets/images/6.jpg'),
    },
    {
        id: '4',
        title: 'Startup Pitch Night',
        desc: '',
        date: '20 Nov 2024',
        location: 'London, UK',
        tag: 'Business',
        status: 'Apply Now',
        image: require('@assets/images/7.jpg'),
    },
];

const featuredEvents = [
    {
        id: '1',
        title: 'Masterclass La royauté',
        date: '12–13 Mar 2025',
        location: 'Brazzaville, Congo',
        tag: ['Conférence', ' Valeur'],
        status: 'S\'inscrire',
        image: require('@assets/images/2.jpg'),
    },
    {
        id: '2',
        title: 'Festival de la Rumba',
        date: '20–21 Avr 2025',
        location: 'Kinshasa, RDC',
        tag: 'Musique',
        status: 'Rejoindre',
        image: require('@assets/images/3.jpg'),
    },
    {
        id: '3',
        title: 'La Grande finale',
        date: '20–21 Jan 2025',
        location: 'Kinshasa, RDC',
        tag: 'Fashion',
        status: 'S\'inscrire',
        image: require('@assets/images/4.jpg'),
    },
];

const topEvent = {
    day: '9',
    month: 'Jan',
    year: '2025',
    category: 'Job Market',
    online: true,
    title: 'Trends + Recruiter Advice',
    time: '2:00 AM GMT +05:00',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d',
};

//
// export const HomeScreen = () => {
//     const COLORS : any = useThemeColorsHooks();
//     const styles : any = HomeStyles(COLORS);
//     const [selectedCategory, setSelectedCategory] = useState('All');
//     const navigation : any = useNavigation();
//
//     return (
//         <View style={styles.container}>
//             <ScrollView
//                 showsVerticalScrollIndicator={false}
//                 contentContainerStyle={styles.scrollContent}>
//
//                 {/* Header */}
//                 <HeaderComponent />
//
//                 {/* Welcome */}
//                 <HomeWelcomeComponent />
//
//
//                 {/* Search + Filter */}
//                 <View style={[globalStyle.ph15, globalStyle.pv15]}>
//                     <HomeEventSearchComponent navigation={navigation} onSearch={(query) => console.log("Recherche :", query)} />
//                 </View>
//
//                 <CategoriesComponent
//                     categories={categories}
//                     selectedCategory={selectedCategory}
//                     onSelect={setSelectedCategory}
//                     styles={styles}
//                     colors={COLORS}
//                 />
//
//                 {/* Featured Events */}
//                 <FeaturedEventsComponent
//                     events={featuredEvents}
//                     styles={styles}
//                     onViewAll={() => {
//                         navigation.navigate('EventFilter');
//                     }}
//                 />
//
//                 {/* Popular Events */}
//                 <PopularEventsComponent
//                     events={popularEvents}
//                     styles={styles}
//                 />
//
//                 {/* TOP EVENT */}
//                <TopEventComponent event={topEvent}  />
//
//
//                 {/* Explore Events */}
//                 <ExploreEventsComponent
//                     events={popularEvents}
//                     styles={styles}
//                 />
//
//                 {/* Dont miss Events */}
//                 <DontMissEventsComponent
//                     events={upcomingEvents}
//                     styles={styles}
//                     onViewAll={() => navigation.navigate('EventFilter')}
//                 />
//
//
//                 {/* Bloc 4 : Recommended Event - slider compact */}
//                 <RecommendedEventsComponent
//                     events={recommendedEvents}
//                     styles={styles}
//                     onViewAll={() => navigation.navigate('EventFilter')}
//                 />
//
//                 {/* Espace en bas pour permettre un bon scrolling */}
//                 <View style={{height: 50, marginTop: 50}}/>
//             </ScrollView>
//         </View>
//     );
// };



export const HomeScreen = () => {
    const COLORS: any = useThemeColorsHooks();
    const styles: any = HomeStyles(COLORS);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const navigation: any = useNavigation();

    // Liste de toutes les sections du Home
    const sections = [
        { key: 'header', component: <HeaderComponent /> },
        { key: 'welcome', component: <HomeWelcomeComponent /> },
        {
            key: 'search',
            component: (
                <View style={[globalStyle.ph15, globalStyle.pt10]}>
                    <HomeEventSearchComponent
                        navigation={navigation}
                        onSearch={(query) => console.log("Recherche :", query)}
                    />
                </View>
            )
        },
        {
            key: 'categories',
            component: (
                <CategoriesComponent
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onSelect={setSelectedCategory}
                    styles={styles}
                    colors={COLORS}
                />
            )
        },
        {
            key: 'featured',
            component: (
                <FeaturedEventsComponent
                    events={featuredEvents}
                    styles={styles}
                    onViewAll={() => navigation.navigate('EventFilter')}
                />
            )
        },
        {
            key: 'popular',
            component: (
                <PopularEventsComponent
                    events={popularEvents}
                    styles={styles}
                />
            )
        },
        {
            key: 'top',
            component: <TopEventComponent event={topEvent} />
        },
        {
            key: 'explore',
            component: (
                <ExploreEventsComponent
                    events={popularEvents}
                    styles={styles}
                />
            )
        },
        {
            key: 'dontMiss',
            component: (
                <DontMissEventsComponent
                    events={upcomingEvents}
                    styles={styles}
                    onViewAll={() => navigation.navigate('EventFilter')}
                />
            )
        },
        {
            key: 'recommended',
            component: (
                <RecommendedEventsComponent
                    events={recommendedEvents}
                    styles={styles}
                    onViewAll={() => navigation.navigate('EventFilter')}
                />
            )
        },
        {
            key: 'spacer',
            component: <View style={{height: 50, marginTop: 50}} />
        }
    ];

    return (
        <FlatList
            data={sections}
            keyExtractor={(item) => item.key}
            renderItem={({ item }) => item.component}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            style={{ backgroundColor: COLORS.white }}
        />
    );
};