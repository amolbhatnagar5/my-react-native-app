import { Text, View } from "react-native"
import Ionicons from '@expo/vector-icons/Ionicons'

const BottomTabIcon = ({focused, iconname}) => {
  return (
    <>
     <View>
        <Text>
          <Ionicons name={iconname} size={25} style={{color:"white"}}/>
        </Text>
     </View>
    </>
  )
}

export default BottomTabIcon
