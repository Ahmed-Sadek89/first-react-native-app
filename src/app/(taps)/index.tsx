import "@/global.css";
import { Image, StyleSheet, Text, View } from 'react-native';
import Logo from "./../../../assets/imgs/logo_light.png";


export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={Logo}
        style={styles.image}
      />
      <View style={styles.textContent}>
        <Text style={styles.textTitle}>The number 1</Text>
        <Text style={styles.textSubTitle}>Reading list app</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    rowGap: 15
  },
  image: {
    borderRadius: 20,
    boxShadow: "5px 5px 5px #ddd"
  },
  textContent: {
    alignItems: "center",
    justifyContent: "center",
  },
  textTitle: {
    fontSize: 30,
    fontWeight: "bold"
  },
  textSubTitle: {
    fontSize: 20
  }
})
