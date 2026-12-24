import React, {useEffect, useState} from 'react';
import {InteractionManager, SafeAreaView, StyleSheet, Text, View, useWindowDimensions} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {loadRecommendations, type Item} from './recommendations';

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const {width} = useWindowDimensions();
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(async () => {
      setItems(await loadRecommendations());
    });
    return () => task.cancel();
  }, []);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={[styles.header, {width: width - insets.left * 2, paddingTop: insets.top}]}>
        <Text style={styles.title}>Home</Text>
        <Text>Cart</Text>
      </View>
      {items.map(item => (
        <Text key={item.id}>{item.name}</Text>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1},
  header: {flexDirection: 'row', justifyContent: 'space-between'},
  title: {fontSize: 24},
});
