import { SafeAreaView} from "react-native"
import { HelloWorldScreen } from "./src/presentation/screems/HelloWorldScreen"
import { CounterScreen } from "./src/presentation/screems/CounterScreen"
import { PaperProvider } from "react-native-paper"
import { CounterM3Screen } from "./src/presentation/screems/CounterM3Screen"
import IonIcon from 'react-native-vector-icons/Ionicons'
import { BoxObjectModelScreen } from "./src/presentation/screems/BoxObjectModelScreen"
import { DimensionScreen } from "./src/presentation/screems/DimensionScreen"
import { PositionScreen } from "./src/presentation/screems/PositionScreen"
import FlexScreen from "./src/presentation/screems/FlexScreen"
import FlexDirectionScreen from "./src/presentation/screems/FlexDirectionScreen"
import { HomeworksScreen } from "./src/presentation/screems/HomeworksScreen"

export const App = () => {
  return (
    <PaperProvider settings={{ 
      icon: (props) => <IonIcon {...props}/>
    }}>
       <SafeAreaView style={{flex: 1}}>
        {/*<HelloWorldScreen name='Flavio Quisiguina Jr'/>*/}
        {/*<CounterScreen/>*/}
        {/*<CounterM3Screen/>*/}
        {/*<BoxObjectModelScreen/>*/}
        {/*<DimensionScreen/>*/}
        {/*<PositionScreen/>*/}
        {/*<FlexScreen/>*/}
        {/*<FlexDirectionScreen/>*/}
        <HomeworksScreen/>
        </SafeAreaView>
    </PaperProvider>
   
  )
}