import React, {useState} from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { TextInput } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function LocationSearch({ updateLocation }) {
    const [text, setText] = useState();
    const chnageHandler = (val) => {
        setText(val);
    };
    return (
        <View style={styles.searchForm}>
            <TextInput
            placeholder="Search Location..."
            placeholderTextColor="#FFF"
            style={styles.input}
            onChangeText={chnageHandler}
            />

            <TouchableOpacity style={styles.button} onPress={() => updateLocation(text)}>
                    <FontAwesome name="search" size={24} color="white"/>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    searchForm: {
        padding: 20,
        height: 100,
        alignItems: 'flex-start',
        flexDirection: 'row',
    },
    input: {
        flexGrow: 1,
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderColor: '#FFF',
        borderRadius: 15,
        borderWidth: 1,
        fontSize: 15,
        color: '#FFF',
        marginRight: 10
    },
    button: {
        width: 30,
        height: 35,
        color: '#FFF',
        alignItems: 'center',
        justifyContent: 'center',

    }
});