import {StyleSheet} from "react-native";


export const HomeStyles = (COLORS: any) =>
    StyleSheet.create({
        container: {
            flex: 1,
            //  backgroundColor: COLORS.dark,
            backgroundColor: COLORS.white,
            paddingHorizontal: 6,
        },
        containerHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },

        profileContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: -30
        },

        profileImage: {
            width: 40,
            height: 40,
            borderRadius: 20,
            marginRight: 8, // espace entre profil et icône
        },

        notificationIcon: {
            width: 24,
            height: 24,
        },

        badge: {
            position: 'absolute',
            right: -6,   // décale à droite
            top: -4,     // décale en haut
            backgroundColor: 'red',
            borderRadius: 10,
            width: 17,
            height: 17,
            justifyContent: 'center',
            alignItems: 'center',
        },

        badgeText: {
            color: 'white',
            fontSize: 11,
            fontWeight: 'bold',
        },

        logo: {
            width: 110,
            marginLeft: 10,
            marginTop: -20,
            marginBottom: 10,
            height: 40,
            resizeMode: 'contain'
        },

        scrollContent: {
            paddingTop: 5,
            paddingBottom: 20,
        },

        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: 16,
            alignItems: 'center',
        },
        greeting: {
            fontSize: 20,
            color: COLORS.light,
            fontWeight: '600',
        },
        subGreeting: {
            fontSize: 14,
            color: COLORS.gray,
            marginTop: 4,
        },

        categoryButton: {
            paddingVertical: 10,
            paddingHorizontal: 18,
            borderRadius: 20,
            backgroundColor: COLORS.lightGray,
            marginLeft: 9,
        },
        categorySelected: {
            backgroundColor: COLORS.primary,
        },
        categoryText: {
            color: COLORS.light,
            fontSize: 12,
        },
        categoryTextSelected: {
            color: COLORS.dark,
            fontWeight: '600',
        },
        sectionTitle: {
            fontSize: 16,
            color: COLORS.light,
            fontWeight: '600',
            marginLeft: 16,
            marginTop: 35,
            marginBottom: 8,
        },
        eventCard: {
            backgroundColor: COLORS.lightGray,
            borderRadius: 16,
            marginRight: 12,

            width: 240,
            overflow: 'hidden',
        },
        eventImage: {
            width: '100%',
            height: 150,
        },
        eventInfo: {
            padding: 12,
        },
        eventTitle: {
            fontSize: 12,
            color: COLORS.light,
            fontWeight: '600',
        },
        eventDetails: {
            fontSize: 12,
            color: COLORS.gray,
            marginVertical: 4,
        },
        eventTag: {
            fontSize: 10,
            color: COLORS.primary,
            marginBottom: 8,
        },
        joinButton: {
            backgroundColor: COLORS.primary,
            paddingVertical: 6,
            borderRadius: 8,
            alignItems: 'center',
        },
        joinButtonText: {
            color: COLORS.white,
            fontSize: 12,
            fontWeight: '600',
        },
        filterButton: {
            backgroundColor: COLORS.darkGray,
            padding: 14,
            borderRadius: 12,
        },
        filterButtonActive: {
            backgroundColor: COLORS.primary,
            padding: 14,
            color: COLORS.white,
            borderRadius: 12,
        },
        searchZone: {
            marginTop: 20,
            marginBottom: 20,
            marginHorizontal: 10
        },
        searchInput: {
            flex: 1,
            backgroundColor: COLORS.darkGray,
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 14,
            color: COLORS.light,
        },
        categoryHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginHorizontal: 0,
            marginBottom: 12,
        },
        viewAll: {
            fontSize: 13,
            marginRight: 10,
            color: COLORS.primary,
            fontWeight: '600',
        },
        largeCard: {
            width: 280,
            marginRight: 12,
            borderRadius: 16,
            overflow: 'hidden',
            backgroundColor: COLORS.white,
            borderWidth: 1,
            borderColor: COLORS.lightGray,
        },
        largeImage: {
            width: '100%',
            height: 160
        },
        gridCard: {
            flex: 1,
            marginBottom: 12,
            borderRadius: 12,
            backgroundColor: COLORS.darkGray,
            marginHorizontal: 6,
        },
        gridImage: {
            width: '100%',
            height: 120
        },
        listCard: {
            flexDirection: 'row',
            marginBottom: 12,
            backgroundColor: COLORS.lightGray,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: COLORS.gray2,
            padding: 10,
        },
        listImage: {
            width: 80,
            height: 80,
            borderRadius: 8,
            marginRight: 10
        },
        smallCard: {
            width: 140,
            marginRight: 12,
            borderRadius: 12,
            backgroundColor: COLORS.lightGray,
        },
        smallImage: {
            width: '100%',
            height: 100
        },




















        avatar: {
            width: 42,
            height: 42,
            borderRadius: 21,
            marginRight: 10,
        },



        username: {
            fontSize: 14,
            fontWeight: '600',
        },

        bell: {
            fontSize: 20,
        },

        searchBox: {
            backgroundColor: '#EEE',
            borderRadius: 12,
            paddingHorizontal: 12,
            paddingVertical: 10,
            marginBottom: 16,
        },

        tabs: {
            flexDirection: 'row',
            marginBottom: 16,
        },

        tab: {
            paddingHorizontal: 14,
            paddingVertical: 8,
            backgroundColor: '#EEE',
            borderRadius: 20,
            marginRight: 10,
        },

        tabActive: {
            backgroundColor: '#E65A3B',
        },

        tabText: {
            color: '#555',
        },

        tabActiveText: {
            color: '#FFF',
        },







        joinBtn: {
            backgroundColor: '#FFF',
            paddingHorizontal: 16,
            paddingVertical: 6,
            borderRadius: 20,
        },

        joinText: {
            color: '#E65A3B',
            fontWeight: '600',
        },

        featuredImage: {
            width: '100%',
            height: 160,
            borderRadius: 16,
            marginTop: 12,
        },

        smallRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
        },

        smallCard1: {
            width: '48%',
            backgroundColor: '#FFF',
            padding: 12,
            borderRadius: 16,
        },

        smallTitle: {
            fontWeight: '600',
        },

        smallSub: {
            fontSize: 12,
            color: '#777',
            marginBottom: 6,
        },

        smallInfo: {
            fontSize: 12,
            color: '#444',
        },

        free: {
            fontSize: 12,
            fontWeight: '600',
            marginTop: 4,
        },



    });