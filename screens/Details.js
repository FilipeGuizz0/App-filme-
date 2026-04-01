import { View, StyleSheet, ActivityIndicator, ScrollView } from "react-native";
import { useState, useEffect } from "react";
import { Card, Text } from "react-native-paper";
import translate from "translate";

export default function Details({ route }) {

    const { id } = route.params;

    const [data, setData] = useState({});
    const [sinopse, setSinopse] = useState("");
    const [isLoading, setLoading] = useState(true);

    const url = "https://www.omdbapi.com/?";
    const apiKey = "ec50cbce";

    const getMovieInfo = async () => {
        try {
            setLoading(true);
            const response = await fetch(url + "i=" + id + "&plot=full&apikey=" + apiKey);
            const json = await response.json();

            const descricao = await translate(json.Plot, { to: "pt" });

            setData(json);
            setSinopse(descricao);

        } catch (error) {
            console.error("Erro:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getMovieInfo();
    }, []);

    if (isLoading) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator size="large" />
                <Text>Carregando...</Text>
            </View>
        );
    }

    return (
        <ScrollView style={{ backgroundColor: "#121212" }}>
            <View style={styles.container}>
                <Card style={styles.card}>
                    <Card.Cover source={{ uri: data.Poster }} style={styles.imagem} />

                    <Card.Content>
                        <Text style={styles.title}>
                            {data.Title} ({data.Year})
                        </Text>

                        <Text style={styles.info}>
                            ? {data.imdbRating} | ?? {data.Genre}
                        </Text>

                        <Text style={styles.text}>
                            {sinopse}
                        </Text>
                    </Card.Content>
                </Card>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
    loading: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    card: {
        borderRadius: 15,
        overflow: "hidden",
        elevation: 5,
    },
    imagem: {
        height: 350,
    },
    title: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 10,
    },
    info: {
        color: "#bbb",
        marginTop: 5,
    },
    text: {
        color: "#ccc",
        marginTop: 10,
    },
});