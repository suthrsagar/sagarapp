import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Wellcome = () => {
  return (
    <View>
      <View style={{ flexDirection: 'row' , height:'45%', backgroundColor:'gray'}}>
        <Text style={{ color: '#ffadad', fontSize: 35, fontWeight: 'bold' }}>
          Vapar
        </Text>
        <Text style={{ color: 'black', fontSize: 35, fontWeight: 'bold' }}>
          App
        </Text>
      </View>
    </View>
  );
};

export default Wellcome;

const styles = StyleSheet.create({});
