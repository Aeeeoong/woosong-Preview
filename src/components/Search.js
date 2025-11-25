import React, { useEffect, useMemo, useState, memo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import RemixIcon from 'react-native-remix-icon';

import { palette } from '../styles/globalStyles';
import { FormInput, FormSelect } from './ui/FormInputs';

export const DEFAULT_SEARCH_CATEGORIES = [
  { label: '전체', value: 'all' },
  { label: '학교공지', value: 'school' },
  { label: '학과공지', value: 'department' },
  { label: '수업공지', value: 'class' },
];

/**
 * 검색 UI 컴포넌트.
 * - 검색 조건을 입력받아 상위 컴포넌트에 전달한다.
 * - 실제 데이터 필터링 및 결과 렌더링은 상위에서 담당하도록 분리(SRP).
 *
 * @param {Object} props - 컴포넌트 props
 * @param {Array<{label: string, value: string}>} [props.categories=DEFAULT_SEARCH_CATEGORIES] - 검색 카테고리 목록 (선택)
 * @param {string} [props.defaultCategoryValue] - 초기 선택 카테고리 값 (선택)
 * @param {boolean} [props.loading=false] - 검색 로딩 상태 (선택)
 * @param {Function} [props.onSubmit] - 검색 실행 시 호출되는 콜백 (선택)
 * @param {Function} [props.onCategoryChange] - 카테고리 변경 시 호출되는 콜백 (선택)
 * @param {Function} [props.onKeywordChange] - 키워드 변경 시 호출되는 콜백 (선택)
 */
function Search({
  categories = DEFAULT_SEARCH_CATEGORIES,
  defaultCategoryValue,
  loading = false,
  onSubmit,
  onCategoryChange,
  onKeywordChange,
}) {
  // 사용 가능한 카테고리 목록. 비어있다면 기본 카테고리를 사용한다.
  const resolvedCategories = useMemo(() => (categories?.length ? categories : DEFAULT_SEARCH_CATEGORIES), [categories]);

  // 최초 기본 카테고리. 프롭으로 특정 value가 넘어오면 우선 적용한다.
  const initialCategory = useMemo(() => {
    if (!resolvedCategories.length) {
      return { label: '', value: '' };
    }

    if (defaultCategoryValue) {
      const matched = resolvedCategories.find((item) => item.value === defaultCategoryValue);
      if (matched) {
        return matched;
      }
    }

    return resolvedCategories[0];
  }, [resolvedCategories, defaultCategoryValue]);

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [keyword, setKeyword] = useState('');

  /**
   * 카테고리 목록이 갱신되었을 때 현재 선택이 유효한지 확인하고,
   * 사라졌다면 첫 번째 카테고리로 대체한다.
   */
  useEffect(() => {
    setSelectedCategory((prev) => {
      if (!resolvedCategories.length) {
        return { label: '', value: '' };
      }

      if (prev?.value) {
        const stillValid = resolvedCategories.find((item) => item.value === prev.value);
        if (stillValid) {
          return stillValid;
        }
      }

      return resolvedCategories[0] ?? prev;
    });
  }, [resolvedCategories]);

  /**
   * 키워드가 변경되면 로컬 상태와 상위 콜백을 업데이트한다.
   */
  const handleKeywordChange = (value) => {
    setKeyword(value);
    onKeywordChange?.(value);
  };

  /**
   * 카테고리 선택 모달에서 항목을 고르면 즉시 반영한다.
   */
  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    onCategoryChange?.(category);
  };

  /**
   * 검색 버튼 또는 키보드 submit 시 상위에 현재 조건을 넘긴다.
   * 로딩 중에는 중복 요청을 막기 위해 동작하지 않는다.
   */
  const handleSearch = () => {
    if (loading) {
      return;
    }
    onSubmit?.({
      category: selectedCategory,
      keyword: keyword.trim(),
    });
  };

  return (
    <View style={styles.searchContainer}>
      <View style={styles.searchRow}>
        {/* 
          카테고리 선택 (FormSelect 사용) 
          - control prop을 넘기지 않았으므로 '비제어 모드'로 동작합니다.
          - value와 onValueChange를 직접 관리합니다.
          - style prop을 통해 기본 스타일을 덮어쓰고 커스텀 디자인을 적용합니다.
        */}
        <View style={styles.selectWrapper}>
          <FormSelect
            value={selectedCategory.value}
            onValueChange={(val) => {
              const category = resolvedCategories.find(c => c.value === val);
              handleSelectCategory(category);
            }}
            options={resolvedCategories}
            placeholder="선택"
            style={styles.selectBoxTrigger} // 커스텀 컨테이너 스타일
            inputStyle={styles.selectBoxLabel} // 커스텀 텍스트 스타일
          />
        </View>

        {/* 
          키워드 입력 영역 + 검색 아이콘 
          - FormInput을 사용하여 텍스트 입력을 처리합니다.
          - 마찬가지로 control prop 없이 사용하여 일반 TextInput처럼 동작합니다.
        */}
        <View style={styles.searchInputWrapper}>
          <FormInput
            value={keyword}
            onChangeText={handleKeywordChange}
            placeholder="검색어를 입력하세요"
            placeholderTextColor="#9CA3AF"
            style={styles.searchTextInput} // 커스텀 스타일 (투명 배경, 테두리 제거 등)
            returnKeyType="search"
            onSubmitEditing={handleSearch}
          />
          <Pressable style={styles.searchButton} onPress={handleSearch} disabled={loading}>
            {loading ? (
              <ActivityIndicator size="small" color={palette.primary} />
            ) : (
              <RemixIcon name="search-line" size={20} color="#2563EB" />
            )}
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default memo(Search);

const styles = StyleSheet.create({
  searchContainer: {
    marginVertical: 10,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 8,
  },
  selectWrapper: {
    minWidth: 140,
  },
  selectBoxTrigger: {
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#fff',
  },
  selectBoxLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  searchInputWrapper: {
    flex: 1,
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#fff',
    paddingHorizontal: 14,
  },
  searchTextInput: {
    flex: 1,
    height: 40, // 높이 명시
    fontSize: 15,
    color: '#111827',
    // FormInput 기본 스타일 덮어쓰기 (투명 배경, 테두리 제거)
    borderWidth: 0,
    backgroundColor: 'transparent',
    borderRadius: 0,
    paddingHorizontal: 0,
    paddingVertical: 0, // 중요: 높이가 작을 때 텍스트 잘림 방지
  },
});
