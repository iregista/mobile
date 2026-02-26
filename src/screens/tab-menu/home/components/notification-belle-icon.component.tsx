import React, { useRef, useEffect } from 'react';
import { Animated, View, Text, StyleSheet } from 'react-native';
import DryRemixIcon from "../../../../components/dry-remix-icon.tsx";

interface NotificationBellProps {
    count: number;
}

export default function NotificationBell({ count }: NotificationBellProps) {
    const rotateAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (count > 0) {
            Animated.sequence([
                Animated.timing(rotateAnim, {
                    toValue: 1,
                    duration: 150,
                    useNativeDriver: true,
                }),
                Animated.timing(rotateAnim, {
                    toValue: -1,
                    duration: 150,
                    useNativeDriver: true,
                }),
                Animated.timing(rotateAnim, {
                    toValue: 0,
                    duration: 150,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [count, rotateAnim]);

    const rotate = rotateAnim.interpolate({
        inputRange: [-1, 1],
        outputRange: ['-15deg', '15deg'],
    });

    return (
        <View style={styles.container}>
            <Animated.View style={{ transform: [{ rotate }] }}>
                <DryRemixIcon name={'ri-notification-2-line'} size={25} />
            </Animated.View>

            {count > 0 && (
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>{count}</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
    },
    badge: {
        position: 'absolute',
        right: -6,
        top: -4,
        backgroundColor: 'red',
        borderRadius: 10,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    },
});