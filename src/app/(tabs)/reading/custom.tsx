import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  Modal,
  TextInput,
  Alert,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { ArrowLeft, Plus, Heart, List, Info, X, Trash2 } from 'lucide-react-native';
import { COLORS, CARD_ASPECT_RATIO } from '../../../constants/theme';
import { SpreadPosition } from '../../../types/spread';
import { saveCustomSpread, getCustomSpreadCount } from '../../../lib/customSpreads';

export default function CustomSpreadBuilder() {
  const router = useRouter();
  const screenWidth = Dimensions.get('window').width;
  const canvasWidth = screenWidth - 32;
  const canvasHeight = canvasWidth * 1.2;
  const cardWidth = 80;
  const cardHeight = cardWidth / CARD_ASPECT_RATIO;

  const [positions, setPositions] = useState<SpreadPosition[]>([]);
  const [selectedPosition, setSelectedPosition] = useState<number | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [spreadCount, setSpreadCount] = useState(0);

  const [editName, setEditName] = useState('');
  const [editQuestion, setEditQuestion] = useState('');
  const [spreadName, setSpreadName] = useState('');
  const [spreadDescription, setSpreadDescription] = useState('');

  useState(() => {
    loadSpreadCount();
  });

  const loadSpreadCount = async () => {
    const count = await getCustomSpreadCount();
    setSpreadCount(count);
  };

  const handleAddPosition = () => {
    if (spreadCount >= 3) {
      Alert.alert(
        'Limit Reached',
        'Free users can create up to 3 custom spreads. Upgrade to Thread Weaver for unlimited spreads.',
        [{ text: 'OK' }]
      );
      return;
    }

    const newPosition: SpreadPosition = {
      index: positions.length + 1,
      name: `Position ${positions.length + 1}`,
      question: '',
      x: 50,
      y: 50,
      rotation: 0,
    };
    setPositions([...positions, newPosition]);
  };

  const handleEditPosition = (index: number) => {
    const position = positions[index];
    setEditName(position.name);
    setEditQuestion(position.question || '');
    setSelectedPosition(index);
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    if (!editName.trim()) {
      Alert.alert('Required', 'Position name is required');
      return;
    }

    if (selectedPosition !== null) {
      const updated = [...positions];
      updated[selectedPosition] = {
        ...updated[selectedPosition],
        name: editName,
        question: editQuestion.trim() || undefined,
      };
      setPositions(updated);
    }

    setShowEditModal(false);
    setEditName('');
    setEditQuestion('');
    setSelectedPosition(null);
  };

  const handleDeletePosition = () => {
    if (selectedPosition !== null) {
      Alert.alert(
        'Delete Position',
        'Are you sure you want to delete this position?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: () => {
              const updated = positions.filter((_, i) => i !== selectedPosition);
              const reindexed = updated.map((p, i) => ({ ...p, index: i + 1 }));
              setPositions(reindexed);
              setShowEditModal(false);
              setEditName('');
              setEditQuestion('');
              setSelectedPosition(null);
            },
          },
        ]
      );
    }
  };

  const handleSaveSpread = async () => {
    if (!spreadName.trim()) {
      Alert.alert('Required', 'Spread name is required');
      return;
    }

    if (!spreadDescription.trim()) {
      Alert.alert('Required', 'Spread description is required');
      return;
    }

    if (positions.length === 0) {
      Alert.alert('Required', 'Add at least one position to your spread');
      return;
    }

    const spread = {
      id: `custom_${Date.now()}`,
      name: spreadName,
      description: spreadDescription,
      category: 'custom' as const,
      positions,
      isBuiltIn: false,
      isPremium: false,
    };

    const success = await saveCustomSpread(spread);
    if (success) {
      Alert.alert('Success', 'Custom spread created!', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
    }
  };

  return (
    <View className="flex-1" style={{ backgroundColor: COLORS.parchment }}>
      <View
        className="flex-row items-center px-4 pt-12 pb-4"
        style={{ backgroundColor: COLORS.forestDark }}
      >
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <ArrowLeft size={24} color={COLORS.textInverse} />
        </TouchableOpacity>
        <View className="flex-1">
          <Text className="text-xl font-bold" style={{ color: COLORS.textInverse }}>
            Create New Tarot Spread
          </Text>
          <Text className="text-sm mt-1" style={{ color: COLORS.goldLight }}>
            {spreadCount}/3 custom spreads
          </Text>
        </View>
        <TouchableOpacity onPress={() => setShowInfo(true)}>
          <Info size={24} color={COLORS.textInverse} />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1">
        <Text className="text-sm px-4 py-3" style={{ color: COLORS.textSecondary }}>
          Create a new card from the toolbar below. Drag the card to place it in position. Tap an
          existing card to edit the position info or delete that card.
        </Text>

        <View
          className="mx-4 rounded-lg"
          style={{
            width: canvasWidth,
            height: canvasHeight,
            backgroundColor: COLORS.parchmentDark,
            position: 'relative',
          }}
        >
          {positions.map((position, index) => (
            <DraggableCard
              key={index}
              position={position}
              index={index}
              canvasWidth={canvasWidth}
              canvasHeight={canvasHeight}
              cardWidth={cardWidth}
              cardHeight={cardHeight}
              onPositionChange={(x, y) => {
                const updated = [...positions];
                updated[index] = { ...updated[index], x, y };
                setPositions(updated);
              }}
              onPress={() => handleEditPosition(index)}
            />
          ))}
        </View>

        <View className="flex-row items-center justify-center px-4 py-6 space-x-4">
          <TouchableOpacity
            className="p-4 rounded-full"
            style={{ backgroundColor: COLORS.forestLight }}
            disabled
          >
            <Heart size={24} color={COLORS.textInverse} />
          </TouchableOpacity>

          <TouchableOpacity
            className="p-4 rounded-full"
            style={{ backgroundColor: COLORS.forest }}
            onPress={handleAddPosition}
          >
            <Plus size={32} color={COLORS.textInverse} />
          </TouchableOpacity>

          <TouchableOpacity
            className="p-4 rounded-full"
            style={{ backgroundColor: COLORS.forestLight }}
            onPress={() => setShowSummaryModal(true)}
          >
            <List size={24} color={COLORS.textInverse} />
          </TouchableOpacity>
        </View>

        {positions.length > 0 && (
          <TouchableOpacity
            className="mx-4 mb-6 py-4 rounded-lg"
            style={{ backgroundColor: COLORS.forest }}
            onPress={() => setShowSaveModal(true)}
          >
            <Text className="text-center font-semibold text-lg" style={{ color: COLORS.textInverse }}>
              Save Spread
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      <Modal visible={showInfo} animationType="fade" transparent onRequestClose={() => setShowInfo(false)}>
        <View className="flex-1 justify-center items-center" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <View
            className="mx-4 p-6 rounded-lg"
            style={{ backgroundColor: COLORS.parchment, maxWidth: 400 }}
          >
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-lg font-bold" style={{ color: COLORS.forest }}>
                Creating Custom Spreads
              </Text>
              <TouchableOpacity onPress={() => setShowInfo(false)}>
                <X size={24} color={COLORS.forest} />
              </TouchableOpacity>
            </View>
            <Text className="text-base leading-6 mb-4" style={{ color: COLORS.textPrimary }}>
              Tap the Plus button to add new card positions. Drag each card to arrange your spread
              layout. Tap any card to edit its name and guiding question.
            </Text>
            <Text className="text-base leading-6" style={{ color: COLORS.textPrimary }}>
              Use the List icon to reorder the draw sequence without changing the visual layout.
            </Text>
          </View>
        </View>
      </Modal>

      <EditPositionModal
        visible={showEditModal}
        name={editName}
        question={editQuestion}
        onNameChange={setEditName}
        onQuestionChange={setEditQuestion}
        onSave={handleSaveEdit}
        onDelete={handleDeletePosition}
        onClose={() => {
          setShowEditModal(false);
          setEditName('');
          setEditQuestion('');
          setSelectedPosition(null);
        }}
      />

      <SaveSpreadModal
        visible={showSaveModal}
        name={spreadName}
        description={spreadDescription}
        onNameChange={setSpreadName}
        onDescriptionChange={setSpreadDescription}
        onSave={handleSaveSpread}
        onClose={() => setShowSaveModal(false)}
      />
    </View>
  );
}

interface DraggableCardProps {
  position: SpreadPosition;
  index: number;
  canvasWidth: number;
  canvasHeight: number;
  cardWidth: number;
  cardHeight: number;
  onPositionChange: (x: number, y: number) => void;
  onPress: () => void;
}

function DraggableCard({
  position,
  index,
  canvasWidth,
  canvasHeight,
  cardWidth,
  cardHeight,
  onPositionChange,
  onPress,
}: DraggableCardProps) {
  const offsetX = useSharedValue((position.x / 100) * canvasWidth - cardWidth / 2);
  const offsetY = useSharedValue((position.y / 100) * canvasHeight - cardHeight / 2);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);

  const panGesture = Gesture.Pan()
    .onStart(() => {
      startX.value = offsetX.value;
      startY.value = offsetY.value;
    })
    .onUpdate((e) => {
      offsetX.value = Math.max(0, Math.min(canvasWidth - cardWidth, startX.value + e.translationX));
      offsetY.value = Math.max(0, Math.min(canvasHeight - cardHeight, startY.value + e.translationY));
    })
    .onEnd(() => {
      const newX = ((offsetX.value + cardWidth / 2) / canvasWidth) * 100;
      const newY = ((offsetY.value + cardHeight / 2) / canvasHeight) * 100;
      onPositionChange(Math.round(newX), Math.round(newY));
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: withSpring(offsetX.value) }, { translateY: withSpring(offsetY.value) }],
  }));

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[{ position: 'absolute' }, animatedStyle]}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onPress}
          className="items-center justify-center rounded-lg"
          style={{
            width: cardWidth,
            height: cardHeight,
            backgroundColor: COLORS.rose,
          }}
        >
          <Text className="text-2xl font-bold" style={{ color: COLORS.textInverse }}>
            {index + 1}
          </Text>
          <Text
            className="text-xs mt-1 text-center px-2"
            style={{ color: COLORS.textInverse }}
            numberOfLines={2}
          >
            {position.name}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </GestureDetector>
  );
}

interface EditPositionModalProps {
  visible: boolean;
  name: string;
  question: string;
  onNameChange: (text: string) => void;
  onQuestionChange: (text: string) => void;
  onSave: () => void;
  onDelete: () => void;
  onClose: () => void;
}

function EditPositionModal({
  visible,
  name,
  question,
  onNameChange,
  onQuestionChange,
  onSave,
  onDelete,
  onClose,
}: EditPositionModalProps) {
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View className="flex-1 justify-end" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <View
          className="rounded-t-3xl"
          style={{ backgroundColor: COLORS.parchment, maxHeight: '80%' }}
        >
          <View className="px-6 pt-6 pb-4 border-b" style={{ borderBottomColor: COLORS.divider }}>
            <View className="flex-row items-center justify-between">
              <Text className="text-xl font-bold" style={{ color: COLORS.forest }}>
                Edit Spread Position
              </Text>
              <TouchableOpacity onPress={onClose}>
                <X size={24} color={COLORS.forest} />
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView className="px-6 py-4">
            <Text className="text-sm font-semibold mb-2" style={{ color: COLORS.textSecondary }}>
              Position Name *
            </Text>
            <TextInput
              className="w-full px-4 py-3 mb-4 rounded-lg"
              style={{
                backgroundColor: COLORS.parchmentDark,
                color: COLORS.textPrimary,
                borderWidth: 1,
                borderColor: COLORS.border,
              }}
              placeholder="e.g., Current Situation"
              placeholderTextColor={COLORS.textMuted}
              value={name}
              onChangeText={onNameChange}
            />

            <Text className="text-sm font-semibold mb-2" style={{ color: COLORS.textSecondary }}>
              Position Description/Question
            </Text>
            <TextInput
              className="w-full px-4 py-3 mb-6 rounded-lg"
              style={{
                backgroundColor: COLORS.parchmentDark,
                color: COLORS.textPrimary,
                borderWidth: 1,
                borderColor: COLORS.border,
                minHeight: 80,
              }}
              placeholder="e.g., What energies surround you now?"
              placeholderTextColor={COLORS.textMuted}
              value={question}
              onChangeText={onQuestionChange}
              multiline
              textAlignVertical="top"
            />

            <TouchableOpacity
              className="w-full py-4 mb-3 rounded-lg"
              style={{ backgroundColor: COLORS.forest }}
              onPress={onSave}
            >
              <Text className="text-center font-semibold text-base" style={{ color: COLORS.textInverse }}>
                Save Changes
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="w-full py-4 rounded-lg flex-row items-center justify-center"
              style={{ backgroundColor: COLORS.danger }}
              onPress={onDelete}
            >
              <Trash2 size={20} color={COLORS.textInverse} />
              <Text className="ml-2 font-semibold text-base" style={{ color: COLORS.textInverse }}>
                DELETE POSITION
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

interface SaveSpreadModalProps {
  visible: boolean;
  name: string;
  description: string;
  onNameChange: (text: string) => void;
  onDescriptionChange: (text: string) => void;
  onSave: () => void;
  onClose: () => void;
}

function SaveSpreadModal({
  visible,
  name,
  description,
  onNameChange,
  onDescriptionChange,
  onSave,
  onClose,
}: SaveSpreadModalProps) {
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View className="flex-1 justify-end" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <View
          className="rounded-t-3xl"
          style={{ backgroundColor: COLORS.parchment, maxHeight: '80%' }}
        >
          <View className="px-6 pt-6 pb-4 border-b" style={{ borderBottomColor: COLORS.divider }}>
            <View className="flex-row items-center justify-between">
              <Text className="text-xl font-bold" style={{ color: COLORS.forest }}>
                Save Spread
              </Text>
              <TouchableOpacity onPress={onClose}>
                <X size={24} color={COLORS.forest} />
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView className="px-6 py-4">
            <Text className="text-sm font-semibold mb-2" style={{ color: COLORS.textSecondary }}>
              Spread Name *
            </Text>
            <TextInput
              className="w-full px-4 py-3 mb-4 rounded-lg"
              style={{
                backgroundColor: COLORS.parchmentDark,
                color: COLORS.textPrimary,
                borderWidth: 1,
                borderColor: COLORS.border,
              }}
              placeholder="e.g., My Custom Spread"
              placeholderTextColor={COLORS.textMuted}
              value={name}
              onChangeText={onNameChange}
            />

            <Text className="text-sm font-semibold mb-2" style={{ color: COLORS.textSecondary }}>
              Spread Description *
            </Text>
            <TextInput
              className="w-full px-4 py-3 mb-6 rounded-lg"
              style={{
                backgroundColor: COLORS.parchmentDark,
                color: COLORS.textPrimary,
                borderWidth: 1,
                borderColor: COLORS.border,
                minHeight: 100,
              }}
              placeholder="Describe what this spread is for..."
              placeholderTextColor={COLORS.textMuted}
              value={description}
              onChangeText={onDescriptionChange}
              multiline
              textAlignVertical="top"
            />

            <TouchableOpacity
              className="w-full py-4 rounded-lg"
              style={{ backgroundColor: COLORS.forest }}
              onPress={onSave}
            >
              <Text className="text-center font-semibold text-lg" style={{ color: COLORS.textInverse }}>
                CREATE NEW SPREAD
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
