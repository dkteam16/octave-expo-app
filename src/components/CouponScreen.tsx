import { View } from "react-native";
import { Image, ScrollView, Text, Pressable, ActivityIndicator } from "react-native";
import { useEffect } from "react";

import { couponStyles } from "../styles";
import {
  CartIcon,
  StoreIcon,
  CopyIcon,
  OctaveLogo,
  HeroGradientOverlay,
  SparkTicks,
  BarcodeGraphic,
} from "./coupon";
import { useCoupon } from "../hooks/useCoupon";

/**
 * CouponScreen - thin coordinator for the 3-step coupon flow.
 *
 * Delegates all state and API orchestration to `useCoupon`, and renders
 * the appropriate step UI based on the current step.
 */
export function CouponScreen({
  onComplete,
  onStepChange,
  onStoreLocator,
}: {
  onComplete: (code?: string) => void;
  onStepChange: (step: "select" | "online" | "offline") => void;
  onStoreLocator: () => void;
}) {
  const {
    step,
    copied,
    storeCode,
    loadingStoreCode,
    androidTopOffset,
    handleCopyCode,
    handleSelectOnline,
    handleSelectOffline,
    handleShopNow,
    handleContinueApp,
  } = useCoupon();

  const ONLINE_CODE = "APPFIRST300";

  // Notify parent when step changes
  useEffect(() => {
    onStepChange(step);
  }, [step, onStepChange]);

  // Wrap shop-now and continue to also notify parent via onComplete
  const handleShopNowWithComplete = () => {
    handleShopNow();
    onComplete(ONLINE_CODE);
  };

  const handleContinueAppWithComplete = () => {
    handleContinueApp();
    onComplete();
  };

  // Sync the internal step with the parent's onStepChange callback.
  // (useCoupon manages step internally; onStepChange notifies the parent.)
  // We rely on the parent calling setStep via onStepChange when appropriate.
  // For now, step changes originate from within useCoupon.

  // ----------------------------------------------------
  // Screen 1: Welcome & Mode Selection
  // ----------------------------------------------------
  if (step === "select") {
    return (
      <View style={couponStyles.selectContainer}>
        {/* Hero couple image background */}
        <Image
          source={require("../../assets/coupon-hero-new.jpg")}
          style={couponStyles.heroImage}
        />
        <HeroGradientOverlay />

        <View
          style={[
            couponStyles.selectContent,
            { paddingTop: 14 + androidTopOffset },
          ]}
        >
          {/* Header: OCTAVE logo */}
          <View style={couponStyles.brandHeader}>
            <OctaveLogo />
          </View>

          {/* Welcome Text & Ticket */}
          <View style={couponStyles.welcomeBlock}>
            <Text style={couponStyles.welcomeTitle}>Welcome to Octave!</Text>
            <Text style={couponStyles.welcomeSubtitle}>
              As a new app user, you're eligible for
            </Text>

            {/* Ticket Card with Notches */}
            <View style={couponStyles.ticketWrapper}>
              <View style={couponStyles.ticketBody}>
                {/* Side notches */}
                <View style={couponStyles.ticketNotchLeft} />
                <View style={couponStyles.ticketNotchRight} />

                {/* Accent spark marks */}
                <SparkTicks />

                <Text style={couponStyles.ticketAmount}>₹300 OFF</Text>
                <Text style={couponStyles.ticketDesc}>
                  on your next purchase / bill
                </Text>
              </View>
            </View>

            <Text style={couponStyles.questionText}>
              How would you like to use your offer?
            </Text>
          </View>

          {/* Selection Cards */}
          <View style={couponStyles.optionCardsContainer}>
            {/* Card 1: Use Online */}
            <Pressable
              style={couponStyles.optionCard}
              onPress={handleSelectOnline}
            >
              <View style={couponStyles.optionIconBox}>
                <CartIcon />
              </View>
              <View style={couponStyles.optionTextCol}>
                <Text style={couponStyles.optionTitle}>Use Online</Text>
                <Text style={couponStyles.optionSubtitle}>
                  Shop now on the app or website
                </Text>
              </View>
              <Text style={couponStyles.optionChevron}>›</Text>
            </Pressable>

            {/* Card 2: Use Offline */}
            <Pressable
              style={[
                couponStyles.optionCard,
                loadingStoreCode && { opacity: 0.7 },
              ]}
              onPress={handleSelectOffline}
              disabled={loadingStoreCode}
            >
              <View style={couponStyles.optionIconBox}>
                {loadingStoreCode ? (
                  <ActivityIndicator size="small" color="#111111" />
                ) : (
                  <StoreIcon />
                )}
              </View>
              <View style={couponStyles.optionTextCol}>
                <Text style={couponStyles.optionTitle}>Use Offline</Text>
                <Text style={couponStyles.optionSubtitle}>
                  {loadingStoreCode
                    ? "Claiming store code..."
                    : "Show a code at any Octave store"}
                </Text>
              </View>
              {loadingStoreCode ? (
                <ActivityIndicator size="small" color="#111111" />
              ) : (
                <Text style={couponStyles.optionChevron}>›</Text>
              )}
            </Pressable>
          </View>
        </View>
      </View>
    );
  }

  // ----------------------------------------------------
  // Screen 2: Online Offer Ready
  // ----------------------------------------------------
  if (step === "online") {
    return (
      <View
        style={[
          couponStyles.detailContainer,
          { paddingTop: 50 + androidTopOffset },
        ]}
      >
        {/* Top Header Bar with Back Button */}
        <View style={couponStyles.detailHeaderBar}>
          <OctaveLogo dark />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 16 }}
        >
          {/* Shopping Bag Illustration */}
          <View style={couponStyles.detailIllustrationContainer}>
            <Image
              source={require("../../assets/coupon-bag.png")}
              style={couponStyles.detailIllustrationImage}
            />
          </View>

          {/* Heading */}
          <Text style={couponStyles.detailHeading}>Your Online Offer is Ready!</Text>

          {/* Subtitle with highlighted badge */}
          <Text style={couponStyles.detailSubtitleRow}>
            Use the code below at checkout to get{" "}
            <Text style={couponStyles.highlightBadge}>₹300 OFF</Text> on your next
            purchase.
          </Text>

          {/* Dashed Code Card */}
          <Pressable
            style={couponStyles.dashedCodeBox}
            onPress={() => handleCopyCode(ONLINE_CODE)}
          >
            <Text style={couponStyles.dashedCodeText}>{ONLINE_CODE}</Text>
            <CopyIcon />
          </Pressable>

          {copied && (
            <Text style={couponStyles.copiedToast}>
              Coupon code copied to clipboard!
            </Text>
          )}

          {/* CTA: Copy Code & Shop Now */}
          <Pressable style={couponStyles.ctaButton} onPress={handleShopNowWithComplete}>
            <Text style={couponStyles.ctaButtonText}>Copy Code & Shop Now →</Text>
          </Pressable>

          {/* Divider */}
          <View style={couponStyles.divider} />

          {/* Offer Details */}
          <View style={couponStyles.offerDetailsHeader}>
            <View style={couponStyles.infoIconBadge}>
              <Text style={couponStyles.infoIconText}>i</Text>
            </View>
            <Text style={couponStyles.offerDetailsTitle}>Offer Details</Text>
          </View>
          <Text style={couponStyles.offerBullet}>
            • ₹300 off on your next purchase.
          </Text>
          <Text style={couponStyles.offerBullet}>
            • Applicable on the app and website.
          </Text>
          <Text style={couponStyles.offerBullet}>• Valid for a limited time.</Text>
        </ScrollView>
      </View>
    );
  }

  // ----------------------------------------------------
  // Screen 3: In-Store Offer Ready
  // ----------------------------------------------------
  return (
    <View
      style={[
        couponStyles.detailContainer,
        { paddingTop: 50 + androidTopOffset },
      ]}
    >
      {/* Top Header Bar with Back Button */}
      <View style={couponStyles.detailHeaderBar}>
        <OctaveLogo dark />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 16 }}
      >
        {/* Storefront Illustration */}
        <View style={couponStyles.detailIllustrationContainer}>
          <Image
            source={require("../../assets/coupon-store.png")}
            style={couponStyles.detailIllustrationImage}
          />
        </View>

        {/* Heading */}
        <Text style={couponStyles.detailHeading}>Your In-Store Offer is Ready!</Text>

        {/* Subtitle with highlighted badge */}
        <Text style={couponStyles.detailSubtitleRow}>
          Show this code at the cashier to get{" "}
          <Text style={couponStyles.highlightBadge}>₹300 OFF</Text> on your next
          bill.
        </Text>

        {/* Barcode Card - Tap to copy code */}
        <Pressable
          style={couponStyles.barcodeCard}
          onPress={() => handleCopyCode(storeCode)}
        >
          <BarcodeGraphic />
          <View style={couponStyles.barcodeCodeRow}>
            <Text
              style={couponStyles.barcodeNumber}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.55}
            >
              {storeCode || "Generating code..."}
            </Text>
          </View>
        </Pressable>

        {copied && (
          <Text style={couponStyles.copiedToast}>
            Coupon code copied to clipboard!
          </Text>
        )}

        {/* Store Instructions */}
        <Text style={couponStyles.storePresentText}>
          Present this code at any Octave store.
        </Text>

        {/* On Selected Stores Only - opens the store locator */}
        {onStoreLocator && (
          <Pressable
            style={couponStyles.storeSelectedStoresRow}
            onPress={onStoreLocator}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={couponStyles.storeSelectedStoresText}>
              *On Selected Stores Only
            </Text>
          </Pressable>
        )}

        {/* Divider */}
        <View style={couponStyles.divider} />

        {/* Offer Details */}
        <View style={couponStyles.offerDetailsHeader}>
          <View style={couponStyles.infoIconBadge}>
            <Text style={couponStyles.infoIconText}>i</Text>
          </View>
          <Text style={couponStyles.offerDetailsTitle}>Offer Details</Text>
        </View>
        <Text style={couponStyles.offerBullet}>• ₹300 off on your next purchase.</Text>
        <Text style={couponStyles.offerBullet}>
          • Valid only at Octave retail stores.
        </Text>
        <Text style={couponStyles.offerBullet}>• Valid for a limited time.</Text>

        {/* Subtle dismiss action so users can continue into the store app */}
        <Pressable style={couponStyles.continueLinkButton} onPress={handleContinueAppWithComplete}>
          <Text style={couponStyles.continueLinkText}>Continue to App →</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
