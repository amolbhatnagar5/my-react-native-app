import { TouchableOpacity, Text } from 'react-native';

const Button = ({ btn }) => {
  const {
    title,
    textcolor,
    padding,
    height,
    width,
    bgcolor,
    action,
  } = btn;

  return (
    <TouchableOpacity
      style={{
        padding: padding || 10,
        height: height,
        width: width || '30%',
        backgroundColor: bgcolor || 'blue',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
      }}
      onPress={action}
    >
      <Text
        style={{
          color: textcolor || 'white',
          fontWeight: 'bold',
        }}
      >
        {title || 'Click Me'}
      </Text>
    </TouchableOpacity>
  );
};

export default Button;