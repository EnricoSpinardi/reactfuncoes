import { useState } from 'react';
import { StyleSheet, Text, View, Button, Image} from 'react-native';

export default function App() {
  const[imagem1, setImagem1] = useState(require('./src/boneco1.png'));
  const[imagem2, setImagem2] = useState(require('./src/boneco3.png'));
  const[imagem3, setImagem3] = useState(require('./src/boneco5.png'));
 
  function mudarImagem1(){
    if  (imagem1 === require('./src/boneco1.png')){
      setImagem1(require('./src/boneco2.png'))
    }
    else{
      setImagem1(require('./src/boneco1.png'))
    }
  };
 
  function mudarImagem2(){
    if  (imagem2 === require('./src/boneco3.png')){
      setImagem2(require('./src/boneco4.png'))
    }
    else{
      setImagem2(require('./src/boneco3.png'))
    }
  };
 
  function mudarImagem3(){
    if  (imagem3 === require('./src/boneco5.png')){
      setImagem3(require('./src/boneco6.png'))
    }
    else{
      setImagem3(require('./src/boneco5.png'))
    }
  };
 
 
  return ( //text input
    <View style={styles.principal}>
      <View style={styles.container1}>
        <Text style={styles.text}>Rotina do Boneco</Text>
      </View>
 
      <View style={styles.container2}>
        <Image source={imagem1} style={styles.img1} />
        <Image source={imagem2} style={styles.img2} />
        <Image source={imagem3} style={styles.img3} />
      </View>
 
      <View style={styles.container3}>
        <Button title='Mudar Imagem' onPress={mudarImagem1} />
        <Button title='Mudar Imagem' onPress={mudarImagem2} />
        <Button title='Mudar Imagem' onPress={mudarImagem3} />
      </View>  
    </View>
  );
}
 
const styles = StyleSheet.create({
  principal:{
    flex:1
  },
  container1: {
    flex: 1,
    backgroundColor: '#006437',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container2: {
    flex: 2,
    backgroundColor: '#fbcd18',
    alignItems: 'center',
    justifyContent: 'space-around',
    float: 'left',
    flexDirection: 'row',
  },
  container3: {
    flex: 3,
    backgroundColor: '#006437',
   alignItems: 'center',
    justifyContent: 'space-evenly',
    float: 'left',
    flexDirection: 'row',
    marginBottom: 20,
    marginTop: 20,
  },
  text: {
    fontFamily: 'cursive',
    fontSize: 100,
    color: '#ffffffff',
    fontWeight: 'bold',
    margin: 20,
    textAlign: 'center',
  },
  img1:{
    width: 250,
    height: 250,
    margin: 20,
  },
  img2:{
    width: 200,
    height: 270,
    margin: 20,
  },
  img3:{
    width: 200,
    height: 250,
    margin: 20,
  },
});
