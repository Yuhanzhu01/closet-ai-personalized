
import React, { useState, useCallback, useEffect } from 'react';
import { Screen, Product } from './types';
import LoginScreen from './screens/LoginScreen';
import MarketplaceScreen from './screens/MarketplaceScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import ProfileSettingsScreen from './screens/ProfileSettingsScreen';
import ProfilesListScreen from './screens/ProfilesListScreen';
import OutfitBuilderScreen from './screens/OutfitBuilderScreen';
import BundleSummaryScreen from './screens/BundleSummaryScreen';
import RedirectionScreen from './screens/RedirectionScreen';
import AvatarCustomizeScreen from './screens/AvatarCustomizeScreen';

import { supabase } from './lib/supabaseClient';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.LOGIN);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [userGender, setUserGender] = useState<string>('Female'); // Captured during onboarding
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        // If logged in, go to Market or Onboarding (logic could be refined to check profile existence)
        setCurrentScreen(Screen.MARKETPLACE);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        setCurrentScreen(Screen.MARKETPLACE);
      } else {
        setCurrentScreen(Screen.LOGIN);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const navigateTo = useCallback((screen: Screen, product?: Product) => {
    if (product) setSelectedProduct(product);
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.LOGIN:
        return <LoginScreen onLogin={() => navigateTo(Screen.ONBOARDING)} />;
      case Screen.ONBOARDING:
        return <OnboardingScreen onContinue={() => navigateTo(Screen.PROFILES)} onBack={() => navigateTo(Screen.LOGIN)} />;
      case Screen.PROFILES:
        return <ProfilesListScreen
          onBack={() => navigateTo(Screen.ONBOARDING)}
          onAddProfile={() => navigateTo(Screen.ONBOARDING)}
          onContinue={() => navigateTo(Screen.AVATAR_CUSTOMIZE)}
        />;
      case Screen.AVATAR_CUSTOMIZE:
        return <AvatarCustomizeScreen onSave={() => navigateTo(Screen.MARKETPLACE)} onBack={() => navigateTo(Screen.PROFILES)} />;
      case Screen.MARKETPLACE:
        return <MarketplaceScreen
          userGender={userGender}
          onSelectProduct={(p) => navigateTo(Screen.PRODUCT_DETAIL, p)}
          onNavigateProfile={() => navigateTo(Screen.PROFILE_SETTINGS)}
        />;
      case Screen.PRODUCT_DETAIL:
        return <ProductDetailScreen
          product={selectedProduct}
          onBack={() => navigateTo(Screen.MARKETPLACE)}
          onAddToCart={() => navigateTo(Screen.OUTFIT_BUILDER)}
        />;
      case Screen.PROFILE_SETTINGS:
        return <ProfileSettingsScreen
          onBack={() => navigateTo(Screen.MARKETPLACE)}
          onNavigateProfiles={() => navigateTo(Screen.PROFILES)}
          onNavigateScan={() => navigateTo(Screen.ONBOARDING)}
          onLogout={() => navigateTo(Screen.LOGIN)}
        />;
      case Screen.OUTFIT_BUILDER:
        return <OutfitBuilderScreen onBuyBundle={() => navigateTo(Screen.BUNDLE_SUMMARY)} onBack={() => navigateTo(Screen.MARKETPLACE)} />;
      case Screen.BUNDLE_SUMMARY:
        return <BundleSummaryScreen onGoToStore={() => navigateTo(Screen.REDIRECTION)} onBack={() => navigateTo(Screen.OUTFIT_BUILDER)} />;
      case Screen.REDIRECTION:
        return <RedirectionScreen onReturn={() => navigateTo(Screen.MARKETPLACE)} />;
      default:
        return <LoginScreen onLogin={() => navigateTo(Screen.ONBOARDING)} />;
    }
  };

  return (
    <div className="min-h-screen flex justify-center bg-gray-100">
      <div className="relative w-full max-w-md bg-white shadow-2xl overflow-x-hidden flex flex-col">
        {renderScreen()}
      </div>
    </div>
  );
};

export default App;
