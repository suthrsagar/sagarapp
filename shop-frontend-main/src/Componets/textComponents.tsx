import { Text, TextStyle, ViewStyle } from "react-native"

const TextNormal = (props: { text: string, style?: TextStyle }) => {
    const { text, style } = props
    return <Text style={[style, { fontFamily: "Robot", fontSize: 13 }]}>{text}</Text>

}

const TextBold = (props: { text: string, style?: TextStyle }) => {
    const { text, style } = props
    return <Text style={[style, { fontFamily: "Robot", fontSize: 20, fontWeight: 'bold' }]}>{text}</Text>

}

export { TextNormal, TextBold }