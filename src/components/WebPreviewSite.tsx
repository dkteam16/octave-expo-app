import React from "react";
import {
  View,
  Text,
  useWindowDimensions,
} from "react-native";
import { webPreviewStyles } from "../styles";

export function WebPreviewSite() {
  const { width } = useWindowDimensions();
  const isLargeScreen = width > 768;

  return (
    <View style={webPreviewStyles.container}>
      <View
        style={[
          webPreviewStyles.content,
          { flexDirection: isLargeScreen ? "row" : "column" },
        ]}
      >
        <View style={webPreviewStyles.instructionsPanel}>
          <Text style={webPreviewStyles.brand}>OCTAVE</Text>
          <Text style={webPreviewStyles.title}>Mobile App Wrapper</Text>
          <Text style={webPreviewStyles.subTitle}>Web Preview Mode</Text>

          <View style={webPreviewStyles.infoCard}>
            <Text style={webPreviewStyles.infoTitle}>🔒 Shopify Frame Protection</Text>
            <Text style={webPreviewStyles.infoText}>
              Shopify storefronts enforce{" "}
              <Text style={webPreviewStyles.codeText}>X-Frame-Options: DENY</Text> to
              protect users from clickjacking. Because of this, web browsers
              block live Shopify stores from loading inside an iframe (web
              webview).
            </Text>
          </View>

          <Text style={webPreviewStyles.sectionTitle}>How to test the Live App:</Text>

          <View style={webPreviewStyles.stepRow}>
            <View style={webPreviewStyles.stepNumber}>
              <Text style={webPreviewStyles.stepNumberText}>1</Text>
            </View>
            <View style={webPreviewStyles.stepContent}>
              <Text style={webPreviewStyles.stepTitle}>Start the development server</Text>
              <Text style={webPreviewStyles.stepDesc}>
                Run <Text style={webPreviewStyles.codeText}>npm run android</Text> or{" "}
                <Text style={webPreviewStyles.codeText}>npm run ios</Text> in your
                terminal.
              </Text>
            </View>
          </View>

          <View style={webPreviewStyles.stepRow}>
            <View style={webPreviewStyles.stepNumber}>
              <Text style={webPreviewStyles.stepNumberText}>2</Text>
            </View>
            <View style={webPreviewStyles.stepContent}>
              <Text style={webPreviewStyles.stepTitle}>Open the Mobile Emulator</Text>
              <Text style={webPreviewStyles.stepDesc}>
                Press <Text style={webPreviewStyles.codeText}>a</Text> to open Android
                Emulator, or <Text style={webPreviewStyles.codeText}>i</Text> to open iOS
                Simulator.
              </Text>
            </View>
          </View>

          <View style={webPreviewStyles.stepRow}>
            <View style={webPreviewStyles.stepNumber}>
              <Text style={webPreviewStyles.stepNumberText}>3</Text>
            </View>
            <View style={webPreviewStyles.stepContent}>
              <Text style={webPreviewStyles.stepTitle}>Test on your Physical Phone</Text>
              <Text style={webPreviewStyles.stepDesc}>
                Install the <Text style={webPreviewStyles.boldText}>Expo Go</Text> app,
                and scan the QR code displayed in the terminal.
              </Text>
            </View>
          </View>
        </View>

        <View style={webPreviewStyles.phoneFrameContainer}>
          <View style={webPreviewStyles.phoneFrame}>
            <View style={webPreviewStyles.phoneDynamicIsland} />
            <View style={webPreviewStyles.phoneScreen}>
              <View style={webPreviewStyles.phoneStatusBar}>
                <Text style={webPreviewStyles.statusTime}>09:41</Text>
                <View style={webPreviewStyles.statusIcons}>
                  <Text style={webPreviewStyles.statusIcon}>📶</Text>
                  <Text style={webPreviewStyles.statusIcon}>🔋</Text>
                </View>
              </View>
              <View style={webPreviewStyles.addressBar}>
                <Text style={webPreviewStyles.addressText}>🔒 octave.co.in</Text>
              </View>
              <View style={webPreviewStyles.mockAppContent}>
                <Text style={webPreviewStyles.mockAppBrand}>OCTAVE</Text>
                <View style={webPreviewStyles.mockNav}>
                  <Text style={webPreviewStyles.mockNavItemActive}>Men</Text>
                  <Text style={webPreviewStyles.mockNavItem}>Women</Text>
                  <Text style={webPreviewStyles.mockNavItem}>Kids</Text>
                  <Text style={webPreviewStyles.mockNavItem}>Sale</Text>
                </View>
                <View style={webPreviewStyles.mockHeroBanner}>
                  <Text style={webPreviewStyles.mockHeroTitle}>METTLE</Text>
                  <Text style={webPreviewStyles.mockHeroSub}>New Arrivals '26</Text>
                </View>
                <View style={webPreviewStyles.mockWarningCard}>
                  <Text style={webPreviewStyles.mockWarningTitle}>
                    Native Wrapper Ready
                  </Text>
                  <Text style={webPreviewStyles.mockWarningText}>
                    The Shopify wrapper is configured and fully ready for
                    Android & iOS!
                  </Text>
                  <Text style={webPreviewStyles.mockWarningTextSmall}>
                    To load the live storefront, run this project on a mobile
                    simulator or device.
                  </Text>
                </View>
                <View style={webPreviewStyles.mockProductsGrid}>
                  <View style={webPreviewStyles.mockProduct}>
                    <View style={webPreviewStyles.mockProductImage} />
                    <Text style={webPreviewStyles.mockProductTitle}>Classic Polo</Text>
                    <Text style={webPreviewStyles.mockProductPrice}>₹1,499</Text>
                  </View>
                  <View style={webPreviewStyles.mockProduct}>
                    <View style={webPreviewStyles.mockProductImage2} />
                    <Text style={webPreviewStyles.mockProductTitle}>Slim Fit Denim</Text>
                    <Text style={webPreviewStyles.mockProductPrice}>₹2,499</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}