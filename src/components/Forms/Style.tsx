import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    backgroundColor:" #0333",
    justifyContent: "space-evenly",
    alignItems: "center"
  },
  view_box:{
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    marginBottom: 60
  },
  border_box:{
    borderColor: "#000",
    borderWidth: 1,
    padding:10,
    borderRadius: 15,
    width: "90%",
    height: 80,
    justifyContent: "center",
    alignItems: "center",
  }
});