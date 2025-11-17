import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Image,
  SectionList,
  Pressable,
} from 'react-native';

const SAMPLE_ITEMS = [
  //서버에서 받아오는 데이터형태
  {
    id: 1,
    text: 'Item 1',
    imageUrl: 'https://reactnative.dev/img/tiny_logo.png',
  },
  {
    id: 2,
    text: 'Item 2',
    imageUrl: 'https://reactnative.dev/img/tiny_logo.png',
  },
  {
    id: 3,
    text: 'Item 3',
    imageUrl: 'https://reactnative.dev/img/tiny_logo.png',
  },
  {
    id: 4,
    text: 'Item 4',
    imageUrl: 'https://reactnative.dev/img/tiny_logo.png',
  },
  { id: 5, text: 'Item 5' },
  { id: 6, text: 'Item 6' },
  { id: 7, text: 'Item 7' },
  { id: 8, text: 'Item 8' },
  { id: 9, text: 'Item 9' },
  { id: 10, text: 'Item 10' },
];

// TextInput 컴포넌트
const PizzaTranslator = () => {
  const [text, setText] = useState('');

  return (
    <View style={styles.subContainer}>
      <Text style={styles.title}>TextInput</Text>
      <TextInput
        placeholder="입력하세요."
        onChangeText={setText}
        value={text}
        style={styles.input}
      />
      <View style={styles.outputContainer}>
        <Text style={styles.output}>
          {text
            .split('')
            .map((char) => char && '🍕')
            .join('')}
        </Text>
      </View>
    </View>
  );
};

export default function StudyScreen() {
  const [toggleListType, setToggleListType] = useState('FlatList');
  const renderListItem = useCallback(
    // 아이템이 출력될 형태를 결정하는 함수
    ({ item }) => (
      <View style={styles.item}>
        <Text style={styles.itemText}>{item.text}</Text>
        {item.imageUrl && (
          <Image
            source={{
              uri: item.imageUrl,
            }}
            style={{ width: 20, height: 20 }}
          />
        )}
      </View>
    ),
    []
  );

  return (
    <>
      <Pressable
        style={styles.button}
        onPress={() =>
          setToggleListType(
            toggleListType === 'FlatList' ? 'SectionList' : 'FlatList'
          )
        }
      >
        <Text style={styles.buttonText}>{toggleListType}</Text>
      </Pressable>
      {toggleListType === 'FlatList' ? (
        <FlatList
          style={styles.container}
          contentContainerStyle={styles.contentContainer}
          data={SAMPLE_ITEMS} // 필수 Property Sample items를 받아서 renderItem을 통해 화면에 표시
          renderItem={renderListItem} // 필수 Property
          keyExtractor={(item) => item.id.toString()}
          ListHeaderComponent={
            <>
              <Text style={styles.title}>
                문서(FlatList의 ListHeaderComponent)
              </Text>
              <PizzaTranslator />
              <Text style={styles.sectionTitle}>ScrollView와 FlatList</Text>
              <Text style={styles.sectionTitle}>
                1. 가상스크롤을 사용할 때는 단일 스크롤을 사용하는 것이 좋다.
                여러 개의 컴포넌트가 포함되어야한다면, ListHeaderComponent와
                ListFooterComponent를 사용하자.(ListHeaderComponent,
                ListFooterComponent에도 가상스크롤을 중첩하지 않는다.)
              </Text>
              <Text style={styles.sectionTitle}>
                2. 데이터의 갯수가 적어서 ScrollView를 사용해도 된다. 하지만,
                데이터가 많을 경우 ScrollView는 화면에 표시되지 않더라도 모두
                로딩하므로, 성능 저하가 발생할 수 있다.
              </Text>
              <Text style={styles.sectionTitle}>
                3. FlatList는 시간 경과에 따라 항목 수가 변경될 수 있는 긴
                데이터 목록에 적합
              </Text>
              <Text style={styles.sectionTitle}>
                4. 형제요소로 FaltList나 FooterList를 같이 사용하면 나중에 오는
                요소가 가상스크롤의 높이를 전부 독점한다. 따라서 형제요소로
                FlatList나 FooterList를 같이 사용하지 않는다.
              </Text>
              <Text>
                5. 보통의 인덱스페이지는 ScrollView를 사용하고, infinite나
                30~40섹션 이상이면 가상화 스크롤을 사용한다.
              </Text>
            </>
          }
          ListFooterComponent={
            <Text style={styles.sectionTitle}>
              뒤에 내용이 더 필요하면 FooterComponent를 사용하자.
            </Text>
          }
        />
      ) : (
        <SectionList
          sections={[
            // 필수 Property
            { title: 'A', data: SAMPLE_ITEMS },
            { title: 'B', data: SAMPLE_ITEMS },
            { title: 'C', data: SAMPLE_ITEMS },
          ]}
          renderItem={renderListItem} // 필수 Property
          renderSectionHeader={(
            { section: { title } } // 필수 Property
          ) => <Text style={styles.sectionHeader}>{title}</Text>}
          keyExtractor={(item) => item.id.toString()}
          ListHeaderComponent={<Text style={styles.title}>SectionList</Text>}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: 'blue',
    padding: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingVertical: 10,
  },
  subContainer: {
    width: '100%',
    backgroundColor: '#f0f0f0',
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: 'gray',
    borderRadius: 5,
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
  },
  outputContainer: {
    width: '100%',
    minHeight: 70,
    borderColor: 'gray',
    borderRadius: 5,
    borderWidth: 1,
    padding: 10,
  },
  output: {
    fontSize: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'gray',
  },
  itemText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '600',
    padding: 10,
    backgroundColor: 'lightgray',
  },
});
