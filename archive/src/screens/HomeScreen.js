import React, { useRef, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  Animated,
  Image,
  TextInput,
} from 'react-native';
import RemixIcon from 'react-native-remix-icon';
import { palette } from '../styles/globalStyles';

const FadeInView = (props) => {
  //props를 사용하여 컴포넌트에 전달된 스타일을 적용
  const fadeAnim = useRef(new Animated.Value(0)).current; //useEffect에서 Animated.Value를 사용하기 위해 useRef를 사용(0: 초기값, 시작값)
  useEffect(() => {
    Animated.timing(fadeAnim, {
      //fadeAnim: 변화시킬 값, 여기선 const로 선언하여 사용
      toValue: 1, //최종 값
      duration: 1000, //애니메이션 지속 시간
      useNativeDriver: true, //네이티브 드라이버 사용 여부
    }).start(); //애니메이션 시작
  }, []);

  return (
    <Animated.View style={[props.style, { opacity: fadeAnim }]}>
      {props.children}
    </Animated.View>
  );
};

export default function HomeScreen() {
  const { logout } = useAuth();
  const [number, setNumber] = useState('');
  const [toast, setToast] = useState({ visible: false, message: '' });
  const toastTimerRef = useRef();

  const showToast = (message) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ visible: true, message });
    toastTimerRef.current = setTimeout(() => {
      setToast({ visible: false, message: '' });
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);
  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scrollView} //스크롤 자체 조정 속성
        contentContainerStyle={styles.scrollContent} //내부 요소 위치를 조정하는 속성 alignItems, justifyContent 사용
        showsVerticalScrollIndicator={false} //스크롤 바 숨기기
        horizontal={false} //스크롤 방향 설정
      >
        <Text style={[styles.heading1, styles.title]}>홈 화면</Text>
        <View style={styles.subContainer}>
          <FadeInView style={styles.section}>
            <Text style={[styles.heading3, styles.sectionHeading]}>
              View / Text
            </Text>
            <Text style={[styles.bodyText, styles.sectionText]}>
              1. View: 화면의 영역을 정의하는 컴포넌트
            </Text>
            <Text style={[styles.bodyText, styles.sectionText]}>
              2. Text: 화면에 표시되는 텍스트를 정의하는 컴포넌트
            </Text>
            <Text style={[styles.bodyText, styles.sectionText]}>
              3. Text 내에 Text를 중첩할 수 있음, 중첩된 Text는 inline으로
              처리됨
            </Text>
            <Text style={[styles.bodyText, styles.sectionText]}>
              4. View 내에 Text를 중첩할 수 있음, 중첩된 Text는 block으로 처리됨
            </Text>
            <Text style={[styles.bodyText, styles.sectionText]}>
              5. 모든 텍스트는 Text 태그로 감싸져야 함
            </Text>
            <Text style={[styles.bodyText, styles.sectionText]}>
              6. CSS에서 모든 곳에서 폰트 스타일을 적용하려면, Text 태그를
              커스텀하고 커스텀한 Text 태그를 사용해야한다.
            </Text>
          </FadeInView>

          <FadeInView style={styles.section}>
            <Text style={[styles.heading3, styles.sectionHeading]}>
              Image
            </Text>
            <Text style={[styles.bodyText, styles.sectionText]}>
              1. source: require() 또는 uri 속성을 사용하여 이미지를 로드
            </Text>
            <Image
              style={styles.tinyLogo}
              source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
              onLayout={({ nativeEvent }) => {
                console.log(
                  nativeEvent.layout.width,
                  nativeEvent.layout.height
                );
              }}
            />
          </FadeInView>

          <FadeInView style={styles.section}>
            <Text style={[styles.heading3, styles.sectionHeading]}>
              TextInput
            </Text>
            <TextInput
              style={styles.input}
              onChangeText={setNumber}
              value={number}
              placeholder="useless placeholder"
              keyboardType="numeric"
            />
          </FadeInView>

          <FadeInView style={styles.section}>
            <Text style={[styles.heading3, styles.sectionHeading]}>
              Pressable
            </Text>
            <Pressable
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              pressRetentionOffset={{
                top: 50,
                bottom: 50,
                left: 50,
                right: 50,
              }}
              onLongPress={() => showToast('Long Pressed!')}
              onPress={() => showToast('Pressed!')}
              style={({ pressed }) => [
                styles.iconButton,
                pressed && { backgroundColor: palette.primaryDark },
              ]}
            />
          </FadeInView>

          <FadeInView style={styles.section}>
            <Text style={[styles.heading3, styles.sectionHeading]}>
              ScrollView
            </Text>
            <Text style={[styles.bodyText, styles.sectionText]}>
              1. ScrollView는 높이 제한이 반드시 있어야 동작함
            </Text>
            <Text style={[styles.bodyText, styles.sectionText]}>
              2. ScrollView 자체에 height를 직접 주기 (권장 X)
            </Text>
            <Text style={[styles.bodyText, styles.sectionText]}>
              3. 부모 View들에 전부 높이 제약이 있어야 함 → 대부분 flex: 1
            </Text>
          </FadeInView>

          <Pressable
            style={styles.primaryButton}
            onPress={() => {
              logout();
            }}
            activeOpacity={0.8}
          >
            <RemixIcon name="ri-logout-box-r-line" size={20} color="#fff" />
          <Text style={styles.buttonText}>로그아웃</Text>
          </Pressable>
        </View>
      </ScrollView>

      {toast.visible && (
        <View style={styles.toastContainer}>
          <Text style={styles.toastText}>{toast.message}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.background,
  },
  scrollView: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    alignItems: 'center',
    paddingBottom: 80,
    paddingHorizontal: 24,
  },
  title: {
    marginBottom: 16,
    alignSelf: 'flex-start',
  },
  heading1: {
    fontSize: 28,
    fontWeight: '700',
    color: palette.textPrimary,
  },
  heading3: {
    fontSize: 18,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  bodyText: {
    fontSize: 16,
    lineHeight: 24,
    color: palette.textSecondary,
  },
  subContainer: {
    width: '100%',
    backgroundColor: palette.surface,
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeading: {
    marginBottom: 12,
  },
  sectionText: {
    marginBottom: 8,
  },
  tinyLogo: {
    width: 64,
    height: 64,
    marginTop: 12,
    borderRadius: 12,
  },
  input: {
    height: 48,
    marginTop: 12,
    borderColor: palette.border,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: palette.surface,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.primary,
  },
  primaryButton: {
    marginTop: 16,
    backgroundColor: palette.primary,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: palette.onPrimary,
  },
  toastContainer: {
    position: 'absolute',
    bottom: 32,
    left: 24,
    right: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  toastText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
});
