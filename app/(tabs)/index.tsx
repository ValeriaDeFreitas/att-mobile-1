import React from "react";
import { Linking } from "react-native";
import {
  View,
  Text,
  Image,
  Button,
  TouchableOpacity,
  Pressable,
  StyleSheet,
} from "react-native";
import * as WebBrowser from "expo-web-browser";
import { WebView } from "react-native-webview";
import { useState } from "react";

export default function App() {
  const [showWebView, setShowWebView] = useState(false);

  const githubUrl = "https://github.com/ValeriaDeFreitas";
  const profileImage = "https://avatars.githubusercontent.com/ValeriaDeFreitas";
  const nome = "Valéria de Freitas";

  return (
    <View style={styles.container}>
      {showWebView ? (
        <WebView source={{ uri: githubUrl }} style={{ flex: 1 }} />
      ) : (
        <>
          <Image source={{ uri: profileImage }} style={styles.profileImage} />
          <Text style={styles.name}>{nome}</Text>

          <Button
            title="Abrir perfil no GitHub"
            color="#F7CAC9"
            onPress={() =>
              WebBrowser.openBrowserAsync(
                "https://github.com/ValeriaDeFreitas",
                {
                  presentationStyle:
                    WebBrowser.WebBrowserPresentationStyle.AUTOMATIC,
                }
              )
            }
          />

          <TouchableOpacity
            style={styles.touchable}
            onPress={() => alert("Você clicou no TouchableOpacity!")}
          >
            <Text style={styles.touchableText}>Clique no TouchableOpacity</Text>
          </TouchableOpacity>

          <Pressable
            style={({ pressed }) => [
              styles.pressable,
              { backgroundColor: pressed ? "#FFA07A" : "#FF6347" },
            ]}
            onPress={() => alert("Você clicou no Pressable!")}
          >
            <Text style={styles.pressableText}>Clique no Pressable</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDEBD0",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#F75270",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#F75270",
    marginBottom: 20,
  },

  touchable: {
    backgroundColor: "#DC143C",
    padding: 10,
    borderRadius: 8,
    marginTop: 20,
  },
  touchableText: {
    color: "#fff",
    fontWeight: "bold",
  },
  pressable: {
    marginTop: 20,
    padding: 10,
    borderRadius: 8,
  },
  pressableText: {
    color: "#FFF",
    fontWeight: "bold",
  },
});
