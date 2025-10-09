import React from 'react'
import { Text, View } from 'react-native'

const MovieCard = ({ item }) => {
    return (
        <View>
            <Text className="text-white text-sm">{item.title}</Text>
        </View>
    )
}

export default MovieCard