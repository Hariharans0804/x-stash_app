import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Colors } from '../constants';
import CustomDrawerContent from './CustomDrawerContent';
import { CustomHeader } from '../components';
import { getFromStorage } from '../utils/mmkvStorage';
import { LoginScreen, SplashScreen } from '../features/auth';
import { CreateAccountScreen } from '../features/createAccount'; // ✅ Import your CreateAccountScreen

// 🧭 Import your static drawerList
import { staticDrawerList } from '../data/drawerListPath'; // ✅ change this path to match your project
import { AddServiceScreen } from '../features/service_management';
import { AddCustomerScreen } from '../features/customers';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

// ✅ Helper function: filter drawer items based on user info
const getFilteredDrawerList = (userData) => {
    if (!userData) return [];

    const { userCategory, userType } = userData;
    const routesToShow = [];

    if (userCategory === 'service' && userType === 'B2C') {
        routesToShow.push(
            'Dashboard',
            'Service Management',
            'Service Invoices',
            'Customers',
            'Support',
            'Subscription',
            'Settings'
        );
    } else if (userCategory === 'product' && userType === 'B2C') {
        routesToShow.push(
            'Dashboard',
            'Products',
            'Customers',
            'Invoices',
            'Categories',
            'Support',
            'Subscription',
            'Settings'
        );
    } else if (userCategory === 'product' && userType === 'B2B') {
        routesToShow.push(
            'Dashboard',
            'Organizations',
            'Group Organizations',
            'Pricing List',
            'Inventory',
            'Categories',
            'Products',
            'Customers',
            'Invoices',
            'Support',
            'Subscription',
            'Settings'
        );
    }

    return staticDrawerList.filter((item) => routesToShow.includes(item.label));
};


// 🧱 App Drawer (shown after login)
const AppDrawer = ({ isLoggedIn, setIsLoggedIn }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [drawerList, setDrawerList] = useState([]);

    useEffect(() => {
        const loadDrawerData = async () => {
            const storedUser = getFromStorage('users');
            const userData = storedUser || null;

            const filteredList = getFilteredDrawerList(userData);
            setDrawerList(filteredList);

            setTimeout(() => setIsLoading(false), 400);
        };
        loadDrawerData();
    }, []);

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color={Colors.DEFAULT_SKY_BLUE} />
            </View>
        );
    }

    if (!drawerList || drawerList.length === 0) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color={Colors.DEFAULT_SKY_BLUE} />
            </View>
        );
    }

    return (
        <Drawer.Navigator
            screenOptions={{
                drawerStyle: { backgroundColor: Colors.DEFAULT_WHITE },
            }}
            initialRouteName={drawerList[0]?.route || 'Dashboard'}
            drawerContent={(props) => (
                <CustomDrawerContent {...props} drawerList={drawerList} />
            )}
        >
            {drawerList.map((item, index) => (
                <Drawer.Screen
                    key={index}
                    name={item.route}
                    component={item.component}
                    initialParams={{
                        title: item.label,
                    }}
                    options={({ navigation }) => ({
                        header: () => (
                            <CustomHeader
                                title={item.label}
                                navigation={navigation}
                                isLoggedIn={isLoggedIn}
                                setIsLoggedIn={setIsLoggedIn}
                            />
                        ),
                    })}
                />
            ))}
        </Drawer.Navigator>
    );
};

// 🧭 Root Navigation (controls login vs main app)
const RootNavigator = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkLogin = async () => {
            const token = getFromStorage('token');
            if (token) {
                setIsLoggedIn(true);
            }
            setLoading(false);
        };
        checkLogin();
    }, []);

    if (loading) {
        return <SplashScreen />;
    }

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {isLoggedIn ? (
                <Stack.Screen name="App">
                    {() => <AppDrawer isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />}
                </Stack.Screen>
            ) : (
                <Stack.Screen name="Login">
                    {(props) => <LoginScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
                </Stack.Screen>
            )}
            <Stack.Screen name="CreateAccount" component={CreateAccountScreen} options={{ headerShown: true }} />
            <Stack.Screen name="AddService" component={AddServiceScreen} options={{ headerShown: true }} />
            <Stack.Screen name="AddCustomer" component={AddCustomerScreen} options={{ headerShown: true }} />
        </Stack.Navigator>
    );
};

export default RootNavigator;
