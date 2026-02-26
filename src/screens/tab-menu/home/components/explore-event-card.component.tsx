import React from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';

type Props = {
    image: any;
    title: string;
    description: string;
    tags: string[];
    onPress?: () => void;
};

const ExploreEventCard = ({
                              image,
                              title,
                              description,
                              tags,
                              onPress,
                          }: Props) => {
    return (
        <View style={styles.card}>
            {/* Image */}
            <Image source={image} style={styles.image} />

            {/* Content */}
            <View style={styles.content}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.description}>{description}</Text>

                {/* Tags */}
                <View style={styles.tagsContainer}>
                    {tags?.map((tag, index) => (
                        <View key={index} style={styles.tag}>
                            <Text style={styles.tagText}>{tag}</Text>
                        </View>
                    ))}
                </View>

                {/* Button */}
                <TouchableOpacity style={styles.button} onPress={onPress}>
                    <Text style={styles.buttonText}>Get Ticket</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default ExploreEventCard;


const PURPLE = '#8E2DE2';

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 8,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 4,
        marginVertical: 10,
        marginRight: 20,
    },
    image: {
        width: 130,
        height: 160,
        borderRadius: 16,
    },
    content: {
        flex: 1,
        marginLeft: 14,
        justifyContent: 'space-between',
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111',
    },
    description: {
        fontSize: 13,
        color: '#666',
        marginVertical: 6,
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
        marginVertical: 6,
    },
    tag: {
        borderWidth: 1,
        borderColor: PURPLE,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    tagText: {
        fontSize: 12,
        color: PURPLE,
        fontWeight: '600',
    },
    button: {
        backgroundColor: PURPLE,
        paddingVertical: 10,
        borderRadius: 25,
        alignItems: 'center',
        marginTop: 6,
    },
    buttonText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 14,
    },
});
