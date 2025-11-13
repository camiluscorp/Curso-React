
import { Pressable, Text, View } from "react-native"
import { colors, styles } from '../../config/theme/app-theme';
import { CalculatoButton } from "../components/CalculatoButton";
import { useCalculator } from "../hooks/useCalculator";

export const CalculatorScreen = () => {
    const {
        number,
        prevNumber,
        buildNumber,
        toggleSign,
        clean,
        deleteOperation,
        divideOperation,
        multiplyOperation,
        substractOperation,
        addOperation,
        calculateResult,
    } = useCalculator();

  return (
    <View style={styles.calculatorContiner}>
        <View style={{paddingHorizontal: 30, paddingBottom: 20}}>
            <Text 
                adjustsFontSizeToFit
                numberOfLines={ 1 }
                style={styles.mainResult}>{ number }</Text>
            <Text 
                adjustsFontSizeToFit
                numberOfLines={ 1 }
                style={styles.subResult}>
                { (prevNumber) === '0' ? ' ' : prevNumber } 
            </Text>
        </View>

        <View style={styles.row}>
           <CalculatoButton onPress={() => clean()} label="C" color={colors.lightGray} blackText/>
           <CalculatoButton onPress={() => toggleSign()} label="+/-" color={colors.lightGray} blackText/>
           <CalculatoButton onPress={() => deleteOperation()} label="del" color={colors.lightGray} blackText/>
           <CalculatoButton onPress={() => divideOperation()} label="/" color={colors.orange}/>
        </View>

        <View style={styles.row}>
           <CalculatoButton onPress={() => buildNumber('7')} label="7" />
           <CalculatoButton onPress={() => buildNumber('8')} label="8" />
           <CalculatoButton onPress={() => buildNumber('9')} label="9" />
           <CalculatoButton onPress={() => multiplyOperation()} label="x" color={colors.orange}/>
        </View>

        <View style={styles.row}>
           <CalculatoButton onPress={() => buildNumber('4')} label="4" />
           <CalculatoButton onPress={() => buildNumber('5')} label="5" />
           <CalculatoButton onPress={() => buildNumber('6')} label="6" />
           <CalculatoButton onPress={() => substractOperation()} label="-" color={colors.orange}/>
        </View>

        <View style={styles.row}>
           <CalculatoButton onPress={() => buildNumber('1')} label="1" />
           <CalculatoButton onPress={() => buildNumber('2')} label="2" />
           <CalculatoButton onPress={() => buildNumber('3')} label="3" />
           <CalculatoButton onPress={() => addOperation ()} label="+" color={colors.orange}/>
        </View>

        <View style={styles.row}>
           <CalculatoButton onPress={() => buildNumber('0')} label="0" doubleSize/>
           <CalculatoButton onPress={() => buildNumber('.')} label="." />
           <CalculatoButton onPress={() => calculateResult()} label="=" color={colors.orange}/>
        </View>

    </View>
  )
}
