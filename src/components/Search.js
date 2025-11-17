import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Button, Dialog, Portal } from 'react-native-paper';
import RemixIcon from 'react-native-remix-icon';

import { palette } from '../styles/globalStyles';

/**
 * 기본 검색 카테고리 정의.
 * 필요 시 상위에서 다른 카테고리 배열을 주입할 수 있도록 export 해둔다.
 */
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
  const resolvedCategories = useMemo(
    () => (categories?.length ? categories : DEFAULT_SEARCH_CATEGORIES),
    [categories]
  );

  // 최초 기본 카테고리. 프롭으로 특정 value가 넘어오면 우선 적용한다.
  const initialCategory = useMemo(() => {
    if (!resolvedCategories.length) {
      return { label: '', value: '' };
    }

    if (defaultCategoryValue) {
      const matched = resolvedCategories.find(
        (item) => item.value === defaultCategoryValue
      );
      if (matched) {
        return matched;
      }
    }

    return resolvedCategories[0];
  }, [resolvedCategories, defaultCategoryValue]);

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [keyword, setKeyword] = useState('');
  const [selectorVisible, setSelectorVisible] = useState(false);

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
        const stillValid = resolvedCategories.find(
          (item) => item.value === prev.value
        );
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
   * 카테고리 선택 모달에서 항목을 고르면 즉시 반영하고 모달을 닫는다.
   */
  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    onCategoryChange?.(category);
    setSelectorVisible(false);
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
    <>
      <View style={styles.searchContainer}>
        <View style={styles.searchRow}>
          <Pressable
            style={styles.selectBoxTrigger}
            onPress={() => setSelectorVisible(true)}
          >
            <Text style={styles.selectBoxLabel}>
              {selectedCategory.label || '선택'}
            </Text>
            <RemixIcon name="arrow-down-s-line" size={18} color="#4B5563" />
          </Pressable>

          {/* 키워드 입력 영역 + 검색 아이콘 */}
          <View style={styles.searchInputWrapper}>
            <TextInput
              value={keyword}
              onChangeText={handleKeywordChange}
              placeholder="검색어를 입력하세요"
              placeholderTextColor="#9CA3AF"
              style={styles.searchTextInput}
              returnKeyType="search"
              onSubmitEditing={handleSearch}
            />
            <Pressable
              style={styles.searchButton}
              onPress={handleSearch}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator size="small" color={palette.primary} />
              ) : (
                <RemixIcon name="search-line" size={20} color="#2563EB" />
              )}
            </Pressable>
          </View>
        </View>
      </View>

      {selectorVisible ? (
        <Portal>
          <Dialog
            visible={selectorVisible}
            onDismiss={() => setSelectorVisible(false)}
            style={styles.selectDialog}
          >
            <Dialog.Title style={styles.selectDialogTitle}>
              공지 구분 선택
            </Dialog.Title>
            <Dialog.ScrollArea
              contentContainerStyle={styles.selectDialogScrollArea}
            >
              <View style={styles.selectDialogList}>
                {resolvedCategories.map((category) => {
                  const isActive = category.value === selectedCategory.value;
                  return (
                    <Pressable
                      key={category.value}
                      style={[
                        styles.selectDialogOption,
                        isActive && styles.selectDialogOptionActive,
                      ]}
                      onPress={() => handleSelectCategory(category)}
                    >
                      <Text
                        style={[
                          styles.selectDialogOptionLabel,
                          isActive && styles.selectDialogOptionLabelActive,
                        ]}
                      >
                        {category.label}
                      </Text>
                      {isActive ? (
                        <RemixIcon
                          name="check-line"
                          size={18}
                          color={palette.primary}
                        />
                      ) : null}
                    </Pressable>
                  );
                })}
              </View>
            </Dialog.ScrollArea>
            <Dialog.Actions>
              <Button onPress={() => setSelectorVisible(false)}>닫기</Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
      ) : null}
    </>
  );
}

export default React.memo(Search);

const styles = StyleSheet.create({
  searchContainer: {
    height: 40,
    marginBottom: 12,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  selectBoxTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    minWidth: 140,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  selectBoxLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  searchInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#fff',
    paddingHorizontal: 14,
  },
  searchTextInput: {
    flex: 1,
    height: 40,
    fontSize: 15,
    color: '#111827',
  },
  searchButton: {
    paddingLeft: 12,
    paddingVertical: 8,
  },
  selectDialog: {
    backgroundColor: '#fff',
    borderRadius: 16,
  },
  selectDialogTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: palette.textPrimary,
  },
  selectDialogScrollArea: {
    paddingHorizontal: 0,
  },
  selectDialogList: {
    paddingHorizontal: 24,
    paddingBottom: 8,
  },
  selectDialogOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  selectDialogOptionActive: {
    borderBottomColor: palette.primary,
  },
  selectDialogOptionLabel: {
    fontSize: 15,
    color: '#1F2937',
  },
  selectDialogOptionLabelActive: {
    fontWeight: '600',
    color: palette.primary,
  },
});
