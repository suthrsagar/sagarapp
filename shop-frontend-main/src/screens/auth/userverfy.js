import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getuserdata } from '../../service/api/userapi.ts';
import { useSelector } from 'react-redux';

const Userverfy = () => {
    const navigation = useNavigation();
 
    const checkuser = async () => {
        try {
            const token = await AsyncStorage.getItem("token");
            if (token) {
                // Sync user state in Redux store
                await getuserdata();
                navigation.replace("Main");
            } else {
                navigation.replace("Login");
            }
        } catch (error) {
            console.log("Verification error:", error);
            navigation.replace("Login");
        }
    };

    useEffect(() => {
        checkuser();
    }, []);

    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#fff",
            }}
        >
            <ActivityIndicator size="large" color="#ee3e3e" />
            <Text style={{ marginTop: 15, fontSize: 18 }}>
                Loading...
            </Text>
        </View>
    );
};

export default Userverfy;

const styles = StyleSheet.create({});
