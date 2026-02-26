import {StyleSheet} from "react-native";

export const EventDetailStyles = (COLORS:any) => StyleSheet.create({
    imageWrapper: {
        position: 'relative',
    },

    headerImage: {
        width: '100%',
        height: 360,
    },

    qrImage: {
        width: 170,
        height: 170,
    },

    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(42,60,84,0.7)', // 🔥 règle l’intensité ici
    },

    headerContent: {
        position: 'absolute',
        bottom: 30,
        left: 20,
        right: 20,
    },
    headerContentReturn: {
        position: 'absolute',
        top: 5,
        left: 10,
        right: 10,
    },

    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#fff',
    },

    subtitle: {
        fontSize: 14,
        color: '#eee',
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },

    header: {
        height: 360,
        position: 'relative',
    },


    closeButton: {
        position: 'absolute',
        top: 50,
        right: 20,
        backgroundColor: 'rgba(0,0,0,0.4)',
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },

    closeText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },

    headerOverlay: {
        position: 'absolute',
        bottom: 30,
        left: 20,
        right: 20,
    },

    badge: {
        alignSelf: 'flex-start',
        backgroundColor: '#FF6B6B',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        color: '#fff',
        fontSize: 12,
        marginBottom: 10,
    },

    // title: {
    //     fontSize: 28,
    //     fontWeight: '800',
    //     color: '#fff',
    //     marginBottom: 4,
    // },
    //
    // subtitle: {
    //     fontSize: 14,
    //     color: '#eee',
    // },

    content: {
        paddingVertical: 20,
        marginTop: -20,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        backgroundColor: '#fff',
    },

    row: {
        flexDirection: 'row',
        marginBottom: 24,
        borderBottomWidth: 1,
        borderColor: '#e1e1dd'
    },

    icon: {
        fontSize: 18,
        marginRight: 14,
        marginTop: 2,
    },

    bold: {
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 4,
    },

    muted: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },

    link: {
        color: '#6C63FF',
        fontWeight: '500',
    },

    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 30,
    },

    ticketButton: {
        flex: 1,
        backgroundColor: COLORS.secondary,
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: 'center',
        marginRight: 12,
    },

    ticketText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500',
    },

    iconButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: '#ddd',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 8,
    },
    badgeText: {color: '#fff', fontSize: 12, fontWeight: '600'},
    price: {fontSize: 16, fontWeight: '800', color: '#111'},
    currency: {
        fontSize: 12,
        fontWeight: '400',
        opacity: 0.7,
    },
    period: {fontSize: 13, color: '#666', fontWeight: '600'},
    backButton: {
        position: 'absolute',
        top: 10, // proche du haut
        left: 10,
        backgroundColor: 'rgba(0,0,0,0.3)',
        padding: 8,
        borderRadius: 20,
        zIndex: 20,
    },
})