import {View, StyleSheet} from "react-native";
import {Link, Stack} from "expo-router";

export default function NotFoundScreen(){
    return(
        <>
          <Stack.Screen options={{title: "Oops!, not found"}} />
          <View style={styles.container}>
            <Link style={styles.button} href="/">
              Go back to home screen
            </Link>
          </View>
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#25292e"
    },
    button: {
        fontSize: 20,
        color: "#fff",
        textDecorationLine: "underline",
    }
})