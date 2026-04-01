import { FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { useState, useEffect } from "react";
import { Card, Text } from "react-native-paper";

export default function Home({ navigation }) {

    const [data, setData] = useState([]);
    const [isLoading, setLoading] = useState(true);

    const url = "https://www.omdbapi.com/?";
    const apiKey = "7bfeb30e";

    const getMovies = async () => {
        try {
            const response = await fetch(url + "s=spider&apikey=" + apiKey);
            const json = await response.json();
            setData(json.Search || []);
        } catch (error) {
            console.log("ERRO:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getMovies();
    }, []);

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <FlatList
                    data={data}
                    keyExtractor={(item) => item.imdbID}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate("Details", { id: item.imdbID })}
                            style={styles.cards}
                        >
                            <Card style={styles.card}>
                                <Card.Cover source={{ uri: item.Poster }} />
                                <Card.Content>
                                    <Text style={styles.title}>{item.Title}</Text>
                                    <Text style={styles.year}>{item.Year}</Text>
                                </Card.Content>
                            </Card>
                        </TouchableOpacity>
                    )}
                />
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#121212",
    },
    cards: {
        margin: 10,
    },
    card: {
        borderRadius: 15,
        overflow: "hidden",
        elevation: 5,
    },
    title: {
        color: "#fff",
        fontWeight: "bold",
        marginTop: 5,
    },
    year: {
        color: "#aaa",
    },
});