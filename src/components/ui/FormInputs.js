import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Modal, FlatList } from 'react-native';
import { Controller } from 'react-hook-form';
import { Ionicons } from '@expo/vector-icons';
import { RadioButton, Checkbox } from 'react-native-paper';

// 1. 기본 텍스트 입력 (FormInput)
/**
 * 기본 텍스트 입력 컴포넌트 (FormInput)
 * 
 * 이 컴포넌트는 두 가지 모드로 동작합니다:
 * 1. **Controlled Mode**: `control` prop이 있을 때. `react-hook-form`과 연동됩니다.
 * 2. **Uncontrolled Mode**: `control` prop이 없을 때. 일반 `TextInput`처럼 동작합니다.
 * 
 * @param {Object} props
 * @param {string} props.label - 입력 필드 위에 표시될 라벨
 * @param {Object} [props.control] - react-hook-form의 control 객체
 * @param {string} [props.name] - 폼 필드 이름
 * @param {Object} [props.error] - 에러 객체
 * @param {Object} [props.style] - 추가 스타일 (기본 스타일과 병합됨)
 */
export const FormInput = ({ label, control, name, error, style, ...props }) => {
  // 외부에서 전달받은 style을 기본 스타일(styles.input)과 병합합니다.
  // 배열 순서상 뒤에 있는 스타일이 우선순위가 높습니다.
  const inputStyle = [styles.input, style, error && styles.inputError];

  return (
    <View style={styles.inputContainer}>
      {label && <Text style={styles.label}>{label}</Text>}
      {control ? (
        // 제어 모드: react-hook-form 사용
        <Controller
          control={control}
          name={name}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={inputStyle}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              placeholderTextColor="#aaa"
              {...props} // 나머지 props (placeholder, secureTextEntry 등) 전달
            />
          )}
        />
      ) : (
        // 비제어 모드: 일반 TextInput 사용
        <TextInput
          style={inputStyle}
          placeholderTextColor="#aaa"
          {...props}
        />
      )}
      {error && <Text style={styles.errorText}>{error.message}</Text>}
    </View>
  );
};

// 2. 라디오 버튼 그룹 (FormRadioGroup)
export const FormRadioGroup = ({ label, control, name, error }) => (
  <View style={styles.inputContainer}>
    <Text style={styles.label}>{label}</Text>
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value } }) => (
        <RadioButton.Group onValueChange={onChange} value={value}>
          <View style={styles.radioGroup}>
            <View style={styles.radioItem}>
              <RadioButton value="male" color="#2563ff" />
              <Text style={styles.radioLabel}>남성</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="female" color="#2563ff" />
              <Text style={styles.radioLabel}>여성</Text>
            </View>
          </View>
        </RadioButton.Group>
      )}
    />
    {error && <Text style={styles.errorText}>{error.message}</Text>}
  </View>
);

// 3. 체크박스 (FormCheckbox)
export const FormCheckbox = ({ label, control, name, error }) => (
  <View style={styles.inputContainer}>
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value } }) => (
        <Pressable 
          style={styles.checkboxContainer} 
          onPress={() => onChange(!value)}
        >
          <Checkbox
            status={value ? 'checked' : 'unchecked'}
            color="#2563ff"
          />
          <Text style={styles.checkboxLabel}>{label}</Text>
        </Pressable>
      )}
    />
    {error && <Text style={styles.errorText}>{error.message}</Text>}
  </View>
);

// 4. 셀렉트 박스 (FormSelect)
// 학과 목록은 외부에서 props로 받거나, 여기서 상수로 정의할 수 있습니다.
const DEPARTMENTS = ['컴퓨터공학과', '시각디자인과', '경영학과', '호텔조리과', '유아교육과'];

/**
 * 셀렉트 박스 컴포넌트 (FormSelect)
 * 
 * 이 컴포넌트는 두 가지 모드로 동작합니다:
 * 1. **Controlled Mode (제어 컴포넌트)**: `control` prop이 있을 때. `react-hook-form`과 연동되어 폼 상태를 관리합니다.
 * 2. **Uncontrolled Mode (비제어 컴포넌트)**: `control` prop이 없을 때. `value`와 `onValueChange`를 직접 받아 동작합니다. (예: 검색 필터)
 * 
 * @param {Object} props
 * @param {string} props.label - 입력 필드 위에 표시될 라벨
 * @param {Object} [props.control] - react-hook-form의 control 객체 (제어 모드 시 필수)
 * @param {string} [props.name] - 폼 필드 이름 (제어 모드 시 필수)
 * @param {Object} [props.error] - 에러 객체 (message 속성 포함)
 * @param {string} [props.placeholder] - 선택된 값이 없을 때 표시될 텍스트
 * @param {Array<string|{label:string, value:any}>} [props.options] - 선택 가능한 옵션 목록. 문자열 배열 또는 객체 배열 가능.
 * @param {any} [props.value] - 현재 선택된 값 (비제어 모드)
 * @param {Function} [props.onValueChange] - 값이 변경될 때 호출되는 함수 (비제어 모드)
 * @param {Object} [props.style] - 컨테이너 스타일 커스텀
 * @param {Object} [props.inputStyle] - 내부 텍스트 스타일 커스텀
 */
export const FormSelect = ({ 
  label, 
  control, 
  name, 
  error, 
  placeholder, 
  options = DEPARTMENTS,
  value: propValue,      // Uncontrolled mode value
  onValueChange,         // Uncontrolled mode handler
  style,                 // Custom container style
  inputStyle,            // Custom input style
}) => {
  const [modalVisible, setModalVisible] = useState(false);

  // 옵션이 객체인지 문자열인지 확인하여 라벨/값 추출
  // 예: { label: '전체', value: 'all' } -> label: '전체', value: 'all'
  // 예: '컴퓨터공학과' -> label: '컴퓨터공학과', value: '컴퓨터공학과'
  const getOptionLabel = (option) => (typeof option === 'object' ? option.label : option);
  const getOptionValue = (option) => (typeof option === 'object' ? option.value : option);

  // 선택된 값의 라벨 찾기 (화면에 표시용)
  const getDisplayLabel = (currentValue) => {
    if (!currentValue) return null;
    const selectedOption = options.find(opt => getOptionValue(opt) === currentValue);
    return selectedOption ? getOptionLabel(selectedOption) : currentValue;
  };

  // 실제 렌더링 부분 (제어/비제어 모드 공통 사용)
  const renderSelect = (onChange, value) => (
    <>
      <Pressable 
        style={[styles.input, styles.selectInput, style, error && styles.inputError]}
        onPress={() => setModalVisible(true)}
      >
        <Text style={[styles.inputText, inputStyle, !value && styles.placeholderText]}>
          {getDisplayLabel(value) || placeholder}
        </Text>
        <Ionicons name="chevron-down" size={20} color="#aaa" />
      </Pressable>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable 
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}
        >
          <Pressable 
            style={styles.modalContent}
            onPress={() => {}} // 내부 클릭 시 닫힘 방지
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{label || '선택'}</Text>
              <Pressable onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </Pressable>
            </View>
            <FlatList
              data={options}
              keyExtractor={(item) => String(getOptionValue(item))}
              renderItem={({ item }) => {
                const itemValue = getOptionValue(item);
                const itemLabel = getOptionLabel(item);
                const isSelected = value === itemValue;

                return (
                  <Pressable
                    style={styles.modalItem}
                    onPress={() => {
                      onChange(itemValue); // 값 변경 알림
                      setModalVisible(false); // 모달 닫기
                    }}
                  >
                    <Text style={[
                      styles.modalItemText, 
                      isSelected && styles.modalItemTextSelected
                    ]}>
                      {itemLabel}
                    </Text>
                    {isSelected && (
                      <Ionicons name="checkmark" size={20} color="#2563ff" />
                    )}
                  </Pressable>
                );
              }}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );

  return (
    <View style={styles.inputContainer}>
      {label && <Text style={styles.label}>{label}</Text>}
      {/* control prop 유무에 따라 분기 처리 */}
      {control ? (
        // 제어 모드: react-hook-form의 Controller 사용
        <Controller
          control={control}
          name={name}
          render={({ field: { onChange, value } }) => renderSelect(onChange, value)}
        />
      ) : (
        // 비제어 모드: 직접 전달받은 props 사용
        renderSelect(onValueChange, propValue)
      )}
      {error && <Text style={styles.errorText}>{error.message}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    marginBottom: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  inputError: {
    borderColor: '#ff4444',
    backgroundColor: '#fff0f0',
  },
  errorText: {
    color: '#ff4444',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  // Radio Styles
  radioGroup: {
    flexDirection: 'row',
    gap: 20,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioLabel: {
    fontSize: 16,
    color: '#333',
  },
  // Checkbox Styles
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: -8,
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#333',
  },
  // Select Styles
  selectInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputText: {
    fontSize: 16,
    color: '#333',
  },
  placeholderText: {
    color: '#aaa',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '50%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalItemText: {
    fontSize: 16,
    color: '#333',
  },
  modalItemTextSelected: {
    color: '#2563ff',
    fontWeight: 'bold',
  },
});
