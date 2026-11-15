import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  BackHandler,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const APP_LOGO = require('../../assets/logo.png');

export const SafeAreaProvider = ({ children }) => (
  <View style={navStyles.providerContainer}>{children}</View>
);

export const SafeAreaView = ({ children, style }) => (
  <View style={[navStyles.safeAreaBase, style]}>{children}</View>
);

export const NavigationContainer = ({ children }) => (
  <View style={navStyles.providerContainer}>{children}</View>
);

export function createNativeStackNavigator() {
  const Screen = () => null;

  const Navigator = ({ initialRouteName, screenOptions = {}, children }) => {
    const screens = useMemo(() => {
      const map = {};
      React.Children.forEach(children, (child) => {
        if (child && child.props && child.props.name) {
          map[child.props.name] = child.props;
        }
      });
      return map;
    }, [children]);

    const firstRoute = initialRouteName || Object.keys(screens)[0];
    const [history, setHistory] = useState([{ name: firstRoute, params: {} }]);

    const currentEntry = history[history.length - 1];
    const currentScreen = screens[currentEntry.name] || screens[firstRoute];

    const navigate = useCallback((routeName, params = {}) => {
      setHistory((prev) => [...prev, { name: routeName, params }]);
    }, []);

    const goBack = useCallback(() => {
      setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
    }, []);

    useEffect(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        if (history.length > 1) {
          goBack();
          return true;
        }
        return false;
      });
      return () => sub.remove();
    }, [history.length, goBack]);

    const navigation = useMemo(
      () => ({
        navigate,
        goBack,
        canGoBack: () => history.length > 1,
      }),
      [navigate, goBack, history.length]
    );

    const route = useMemo(
      () => ({
        name: currentEntry.name,
        params: currentEntry.params || {},
      }),
      [currentEntry]
    );

    const headerBg =
      (screenOptions.headerStyle && screenOptions.headerStyle.backgroundColor) ||
      '#065F46';
    const headerTint = screenOptions.headerTintColor || '#FFFFFF';
    const title =
      (currentScreen &&
        currentScreen.options &&
        currentScreen.options.title) ||
      currentEntry.name;

    let renderedContent = null;
    if (currentScreen) {
      if (typeof currentScreen.children === 'function') {
        renderedContent = currentScreen.children({ navigation, route });
      } else if (currentScreen.component) {
        const Comp = currentScreen.component;
        renderedContent = <Comp navigation={navigation} route={route} />;
      }
    }

    return (
      <View style={navStyles.providerContainer}>
        <View style={[navStyles.headerBar, { backgroundColor: headerBg }]}>
          {history.length > 1 ? (
            <TouchableOpacity
              style={navStyles.backButton}
              onPress={goBack}
              activeOpacity={0.75}
            >
              <Ionicons name="arrow-back" size={22} color={headerTint} />
            </TouchableOpacity>
          ) : (
            <Image source={APP_LOGO} style={navStyles.headerLogo} />
          )}
          <Text
            style={[navStyles.headerTitle, { color: headerTint }]}
            numberOfLines={1}
          >
            {title}
          </Text>
          <View style={navStyles.headerPlaceholder} />
        </View>

        <View style={navStyles.screenBody}>{renderedContent}</View>
      </View>
    );
  };

  return { Navigator, Screen };
}

const navStyles = StyleSheet.create({
  providerContainer: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  safeAreaBase: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  headerBar: {
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 10 : 48,
    paddingBottom: 14,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  headerLogo: {
    width: 34,
    height: 34,
    borderRadius: 8,
  },
  headerPlaceholder: {
    width: 34,
    height: 34,
  },
  headerTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
    marginHorizontal: 8,
  },
  screenBody: {
    flex: 1,
  },
});
