# SonicInsight AI - Complete Model Development Pipeline

## 📊 End-to-End System Architecture

```
Dataset Collection
        ↓
Audio Preprocessing
        ↓
Convert Audio → Mel Spectrogram Images
        ↓
Dataset Preparation (Train / Validation / Test)
        ↓
Transfer Learning Model (CNN)
        ↓
Feature Extraction + Fine-Tuning
        ↓
Model Training
        ↓
Model Evaluation
        ↓
Export Trained Model
        ↓
Test with New Audio
        ↓
Integrate into Backend API
        ↓
Frontend Upload / Live Mic Prediction
```

## 1️⃣ Dataset Collection

### Recommended Emotion Speech Datasets

| Dataset | Purpose | Size |
|---------|---------|------|
| **RAVDESS** | High-quality emotional speech | ~1440 files |
| **CREMA-D** | Large dataset with many speakers | ~7442 files |
| **TESS** | Additional emotional samples (Toronto authors) | ~2800 files |

### Combined Dataset Structure

```
dataset/
├── angry/
│   ├── sample_001.wav
│   ├── sample_002.wav
│   └── ...
├── happy/
│   ├── sample_001.wav
│   └── ...
├── sad/
├── neutral/
├── fear/
├── disgust/
└── surprise/
```

### Target Emotions

1. **Happy** - Positive, upbeat tone
2. **Sad** - Melancholic, depressed tone
3. **Angry** - Aggressive, frustrated tone
4. **Neutral** - Monotone, emotionless
5. **Fear** - Anxious, scared tone
6. **Disgust** - Repulsive, revolted tone
7. **Surprise** - Shocked, astonished tone

## 2️⃣ Audio Preprocessing

### Standardization Steps

Audio files from different datasets have inconsistencies that must be fixed:

#### Issues to Handle
- **Sample Rates** - Different Hz (44100, 48000, 22050, etc.)
- **Channels** - Mono vs Stereo
- **Duration** - Variable length files
- **Volume** - Different amplitude levels
- **Noise** - Background noise variations

#### Preprocessing Pipeline

```python
def preprocess_audio(audio_path):
    # 1. Load audio file
    y, sr = librosa.load(audio_path)
    
    # 2. Convert stereo → mono (if needed)
    if len(y.shape) > 1:
        y = np.mean(y, axis=1)
    
    # 3. Resample → 22050 Hz (standard)
    y = librosa.resample(y, orig_sr=sr, target_sr=22050)
    
    # 4. Normalize audio (0 to 1 range)
    y = y / np.max(np.abs(y))
    
    # 5. Fix duration to 3 seconds
    target_samples = 22050 * 3  # 3 seconds
    if len(y) > target_samples:
        y = y[:target_samples]
    else:
        y = np.pad(y, (0, target_samples - len(y)))
    
    return y, 22050
```

#### Preprocessing Output

- **Audio Length**: 3 seconds (constant)
- **Sampling Rate**: 22050 Hz (standard)
- **Channels**: Mono (single channel)
- **Format**: NumPy array (66,150 samples)

## 3️⃣ Convert Audio → Mel Spectrogram Images

### Why Spectrograms?

CNNs cannot process raw audio waveforms directly. We convert audio into spectrogram images that represent frequency information over time.

### Spectrogram Generation Pipeline

```
Raw Audio Waveform
        ↓
Short Time Fourier Transform (STFT)
        ↓
Apply Mel Filter Bank
        ↓
Take Log Scale
        ↓
Mel Spectrogram (Time-Frequency Heatmap)
```

### Mel Spectrogram Conversion Code

```python
def create_mel_spectrogram(y, sr=22050):
    # Compute Mel-scaled spectrogram
    mel_spec = librosa.feature.melspectrogram(
        y=y,
        sr=sr,
        n_mels=128,        # Number of frequency bins
        n_fft=2048,        # Window size
        hop_length=512     # Overlap
    )
    
    # Convert to dB scale (log amplitude)
    mel_spec_db = librosa.power_to_db(mel_spec, ref=np.max)
    
    return mel_spec_db
```

### Output Representation

**Mel Spectrogram Heatmap**
```
Frequency (Mel scale) ↓
████████░░░░░░░░░░░░
████████████░░░░░░░░
██████████████░░░░░░
██████████████████░░
time →
```

- **Shape**: (128, 130) - 128 frequency bins × 130 time steps
- **Values**: -80 dB to 0 dB (log amplitude)
- **Format**: Image-like representation

### Dataset After Conversion

```
spectrogram_dataset/
├── angry/
│   ├── angry_001.png
│   ├── angry_002.png
│   └── ...
├── happy/
│   ├── happy_001.png
│   └── ...
├── sad/
├── neutral/
├── fear/
├── disgust/
└── surprise/
```

## 4️⃣ Train / Validation / Test Split

### Data Stratification

```
Total Dataset = 10,000 audio files

Training Set (70%) → 7,000 files
↓
Model learns patterns

Validation Set (15%) → 1,500 files
↓
Hyperparameter tuning
↓
Prevent overfitting

Test Set (15%) → 1,500 files
↓
Final performance evaluation
↓
Never seen by model during training
```

### Split Distribution Per Emotion

Assuming balanced dataset:

| Emotion | Train | Validation | Test | Total |
|---------|-------|-----------|------|-------|
| Happy | 1,000 | 214 | 214 | 1,428 |
| Sad | 1,000 | 214 | 214 | 1,428 |
| Angry | 1,000 | 214 | 214 | 1,428 |
| Neutral | 1,000 | 214 | 214 | 1,428 |
| Fear | 1,000 | 215 | 215 | 1,430 |
| Disgust | 1,000 | 215 | 215 | 1,430 |
| Surprise | 1,000 | 214 | 214 | 1,428 |
| **Total** | **7,000** | **1,500** | **1,500** | **10,000** |

## 5️⃣ Transfer Learning Model Architecture

### Why Transfer Learning?

- ✅ Faster training
- ✅ Requires less data
- ✅ Better performance
- ✅ Pre-learned features from ImageNet

### Recommended Architecture: ResNet50

```
Input Mel Spectrogram (128×130×1)
        ↓
ImageNet Pretrained ResNet50
        ↓
Feature Extraction Layer
(2048 features)
        ↓
Frozen Pretrained Weights
        ↓
Custom Classification Head
        ↓
Dense Layer (512 neurons)
        ↓
BatchNormalization
        ↓
Dropout (0.3)
        ↓
Output Layer (7 emotions)
        ↓
Softmax Activation
```

### Alternative Models

| Model | Parameters | Speed | Accuracy |
|-------|-----------|-------|----------|
| **ResNet50** | 25.5M | Medium | 81-85% |
| **EfficientNet-B0** | 5.3M | Fast | 79-83% |
| **VGG16** | 138M | Slow | 80-84% |

## 6️⃣ Feature Extraction vs Fine-Tuning

### Strategy 1: Feature Extraction (Fast)

```
Pretrained ResNet50
        ↓
Freeze all layers ❌ No training
        ↓
Extract features (2048)
        ↓
Train only custom head ✅ Train classification layers
        ↓
Emotion prediction
```

**Pros:**
- Fast training (1-2 hours)
- Less overfitting
- Needs less data

**Cons:**
- Lower accuracy
- Model less adapted to audio

### Strategy 2: Fine-Tuning (Better)

```
Pretrained ResNet50
        ↓
Freeze bottom layers ❌ No training
        ↓
Unfreeze top layers ✅ Training
        ↓
Train entire model with low learning rate
        ↓
Emotion prediction
```

**Pros:**
- Higher accuracy (85%+)
- Model highly adapted
- Better generalization

**Cons:**
- Slower training (3-5 hours)
- Requires more careful tuning

### Recommended Workflow

```
Phase 1: Feature Extraction
Training time: 1 hour
Accuracy: 80%
        ↓
Phase 2: Fine-Tuning Top Layers
Training time: 3 hours
Accuracy: 84-86%
        ↓
Final Model Ready
```

## 7️⃣ Model Training

### Training Loop

```python
for epoch in range(1, num_epochs + 1):
    # Forward pass
    logits = model(spectrogram)
    
    # Calculate loss (cross-entropy)
    loss = criterion(logits, labels)
    
    # Backward pass
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()
    
    # Update learning rate (scheduler)
    scheduler.step()
```

### Expected Training Metrics

| Epoch | Loss | Train Acc | Val Acc | Status |
|-------|------|-----------|---------|--------|
| 1 | 1.85 | 25% | 27% | Startup |
| 5 | 1.32 | 58% | 62% | Learning |
| 10 | 0.65 | 78% | 80% | Improving |
| 20 | 0.35 | 85% | 83% | Good |
| 30 | 0.22 | 88% | 85% | Converging |

### Training Configuration

```python
config = {
    "num_epochs": 30,
    "batch_size": 32,
    "learning_rate": 0.001,
    "optimizer": "Adam",
    "scheduler": "StepLR",
    "loss": "CrossEntropyLoss",
    "device": "GPU (CUDA)"
}
```

## 8️⃣ Model Evaluation

### Evaluation Metrics

#### 1. Overall Accuracy
```
Accuracy = Correct Predictions / Total Predictions
Expected: 85%
```

#### 2. Confusion Matrix

```
                 Predicted
           Happy  Sad  Angry  Neutral  Fear  Disgust  Surprise
Actual Happy    200   10    5      5     3    2       0
       Sad      8    195   5      7     3    2       0
       Angry    5    3    200     8     1    2       1
       Neutral  6    8     8    180    10    4       4
       Fear     3    2     2     12   195    3       3
       Disgust 2    2     3      4     2   198      2
       Surprise 1    0     1      4     2    1      196
```

#### 3. Per-Class Metrics

```
Emotion    Precision  Recall  F1-Score
Happy      0.90      0.89    0.89
Sad        0.88      0.87    0.88
Angry      0.90      0.89    0.89
Neutral    0.80      0.80    0.80
Fear       0.88      0.87    0.87
Disgust    0.89      0.89    0.89
Surprise   0.88      0.87    0.88
```

**Definitions:**
- **Precision**: Of predictions marked as "Happy", how many were correct?
- **Recall**: Of all actual "Happy" samples, how many did we find?
- **F1-Score**: Harmonic mean of Precision and Recall

## 9️⃣ Export the Model

### Model Saving

```python
# PyTorch
torch.save(model.state_dict(), "emotion_model.pth")

# Alternative: Full model
torch.save(model, "emotion_model_full.pt")
```

### Model File Formats

| Format | Size | Framework | Use Case |
|--------|------|-----------|----------|
| **.pth** | ~100 MB | PyTorch | Production |
| **.pt** | ~100 MB | PyTorch | Full model |
| **.pkl** | ~50 MB | scikit-learn | Traditional ML |
| **.h5** | ~100 MB | TensorFlow | Keras/TF |

### Output Location

```
backend/
└── trained_models/
    ├── emotion_model.pth
    ├── model_config.json
    └── preprocessing_params.json
```

## 🔟 Test with New Audio

### Testing Pipeline

```
New Audio File (Never Seen Before)
        ↓
Preprocess (Mono, 22050 Hz, 3 sec)
        ↓
Convert to Mel Spectrogram
        ↓
Normalize to Model Input Shape
        ↓
Load Trained Model
        ↓
Inference
        ↓
Get Predictions
        ↓
Return Top Emotion + Confidence
```

### Test Code Example

```python
def test_model(audio_path, model, device):
    # 1. Preprocess
    y, sr = preprocess_audio(audio_path)
    
    # 2. Spectrogram
    mel_spec = create_mel_spectrogram(y, sr)
    
    # 3. Normalize
    if mel_spec.shape != (128, 130):
        mel_spec = resize_spectrogram(mel_spec)
    
    # 4. Convert to tensor
    mel_spec_tensor = torch.from_numpy(mel_spec).unsqueeze(0).to(device)
    
    # 5. Inference
    with torch.no_grad():
        logits = model(mel_spec_tensor)
        probabilities = torch.softmax(logits, dim=1)
    
    # 6. Get prediction
    emotion_idx = torch.argmax(probabilities, dim=1).item()
    confidence = probabilities[0][emotion_idx].item()
    emotion = emotions[emotion_idx]
    
    return {
        "emotion": emotion,
        "confidence": confidence,
        "probabilities": probabilities[0].cpu().numpy()
    }
```

### Expected Test Output

```json
{
  "emotion": "happy",
  "confidence": 0.915,
  "probabilities": {
    "happy": 0.915,
    "sad": 0.032,
    "angry": 0.018,
    "neutral": 0.015,
    "fear": 0.012,
    "disgust": 0.005,
    "surprise": 0.003
  }
}
```

## 1️⃣1️⃣ Backend Inference Pipeline

### Integration Flow

```
Frontend Upload/Mic Recording
        ↓
POST /audio/upload or /audio/live
        ↓
FastAPI Backend Receives Audio
        ↓
Preprocess Audio
(Mono, 22050 Hz, Normalize)
        ↓
Extract Features
(Create Mel Spectrogram)
        ↓
Load Pretrained Model
        ↓
Model Inference
        ↓
Calculate Confidence
        ↓
Extract Audio Features
(ZCR, RMS, Spectral Centroid)
        ↓
Store in MongoDB
        ↓
Return JSON Response
        ↓
Frontend Displays Results
```

### API Response Example

```json
{
  "emotion": "happy",
  "confidence": 0.92,
  "sound_type": "speech",
  "duration": 3.0,
  "features": {
    "zero_crossing_rate": 0.12,
    "rms_energy": 0.21,
    "spectral_centroid": 2500,
    "mfcc_mean": [42.5, 12.3, -5.2, ...]
  },
  "analysis_id": "507f1f77bcf86cd799439011",
  "timestamp": "2026-03-15T10:30:45Z"
}
```

## 1️⃣2️⃣ Live Microphone Prediction

### Real-time Pipeline

```
Microphone Recording (4 seconds)
        ↓
Send Audio Blob to Backend
        ↓
Backend: Preprocess + Spectrogram
        ↓
Model Inference (< 1 second)
        ↓
Return Emotion + Confidence
        ↓
Frontend: Update UI in Real-time
        ↓
Display Emotion Icon + Progress Bar
```

### Expected Response Time

| Operation | Time |
|-----------|------|
| Audio transmission | 100-200 ms |
| Preprocessing | 50-100 ms |
| Spectrogram creation | 30-50 ms |
| Model inference | 100-200 ms |
| API overhead | 50-100 ms |
| **Total** | **330-650 ms** |

## 🎯 Final Complete System

```
┌─────────────────────────────────────────────┐
│         TRAINING PHASE (Offline)            │
├─────────────────────────────────────────────┤
│ 1. Collect & Preprocess Audio Data          │
│ 2. Convert to Mel Spectrograms              │
│ 3. Split Train/Val/Test (70/15/15)          │
│ 4. Train ResNet50 Transfer Learning Model   │
│ 5. Fine-tune Top Layers                     │
│ 6. Evaluate on Test Set                     │
│ 7. Export emotion_model.pth                 │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│    PRODUCTION PHASE (Online)                │
├─────────────────────────────────────────────┤
│                                             │
│    ┌──────────────────────────────┐        │
│    │    React Frontend             │        │
│    │ • Audio Upload               │        │
│    │ • Microphone Recording       │        │
│    │ • Real-time Display          │        │
│    └──────────────────────────────┘        │
│              ↓         ↓                    │
│         Upload    Live Mic                 │
│              ↓         ↓                    │
│    ┌──────────────────────────────┐        │
│    │    FastAPI Backend            │        │
│    │ • Preprocess Audio           │        │
│    │ • Extract Mel Spectrogram    │        │
│    │ • Model Inference            │        │
│    │ • Extract Features (MFCC)    │        │
│    │ • Store in MongoDB           │        │
│    └──────────────────────────────┘        │
│              ↓                              │
│    ┌──────────────────────────────┐        │
│    │   Trained Emotion Model       │        │
│    │   (ResNet50)                  │        │
│    │   emotion_model.pth           │        │
│    └──────────────────────────────┘        │
│              ↓                              │
│    ┌──────────────────────────────┐        │
│    │    MongoDB Database           │        │
│    │ • User data                  │        │
│    │ • Analysis history           │        │
│    │ • Emotion predictions        │        │
│    └──────────────────────────────┘        │
│              ↓                              │
│    ┌──────────────────────────────┐        │
│    │    React Frontend             │        │
│    │ • Display Results            │        │
│    │ • Show Analytics             │        │
│    │ • Download PDF Reports       │        │
│    └──────────────────────────────┘        │
└─────────────────────────────────────────────┘
```

## ⭐ Critical Implementation Notes

### Input to Model
```
Only use: **Mel Spectrogram**
├── Shape: (128 frequency bins, 130 time steps)
├── Values: -80 dB to 0 dB
└── Format: (1, 128, 130) padded for batch
```

### Analytics Visualizations (Frontend Only)
```
These are shown in UI but NOT used by model:
├── Waveform - Visual representation
├── Spectrogram - Full spectrogram
├── MFCCs - Audio features
└── ZCR, RMS - Additional metrics
```

## 🚀 Recommended Approach for Your Project

### Primary Strategy: Mel Spectrogram + ResNet50

**Why this is best:**

✅ State-of-the-art accuracy (85%+)  
✅ Impressive for research/thesis  
✅ Fast inference (<1 second)  
✅ Leverages transfer learning (ResNet50 from ImageNet)  
✅ Beats traditional MFCC + ML approaches  
✅ Scalable to production  

**Framework: PyTorch**

✅ Better for research  
✅ More flexible  
✅ Excellent documentation  
✅ GPU optimization  

### Alternative: MFCC + Traditional ML

❌ Lower accuracy (70-75%)  
❌ Less impressive  
✅ Faster to implement  
✅ Lower computational cost  

## 📈 Expected Project Results

- **Model Accuracy**: 85-88%
- **Training Time**: 4-6 hours (GPU)
- **Inference Time**: < 500 ms per audio
- **Model Size**: ~100 MB
- **Thesis Quality**: Excellent
