const StorageManager = {
  _getDefaultProgress() {
    return {
      masteredRoots: [],
      currentRootIndex: 0,
      lastStudyDate: null
    };
  },

  _validateProgress(data) {
    return (
      data &&
      typeof data === 'object' &&
      Array.isArray(data.masteredRoots) &&
      typeof data.currentRootIndex === 'number'
    );
  },

  getProgress() {
    try {
      const data = localStorage.getItem('oxidation_progress');
      if (!data) {
        return this._getDefaultProgress();
      }
      const parsed = JSON.parse(data);
      if (!this._validateProgress(parsed)) {
        console.warn('Invalid progress data, using default');
        return this._getDefaultProgress();
      }
      return parsed;
    } catch (error) {
      console.error('Failed to load progress:', error);
      return this._getDefaultProgress();
    }
  },

  _saveProgress(progress) {
    try {
      localStorage.setItem('oxidation_progress', JSON.stringify(progress));
      return true;
    } catch (error) {
      console.error('Failed to save progress:', error);
      return false;
    }
  },

  markRootAsMastered(rootId) {
    const progress = this.getProgress();
    if (!progress.masteredRoots.includes(rootId)) {
      progress.masteredRoots.push(rootId);
      progress.lastStudyDate = new Date().toISOString();
      this._saveProgress(progress);
    }
    return progress;
  },

  unmarkRoot(rootId) {
    const progress = this.getProgress();
    progress.masteredRoots = progress.masteredRoots.filter(id => id !== rootId);
    this._saveProgress(progress);
    return progress;
  },

  updateProgress(rootIndex) {
    const progress = this.getProgress();
    progress.currentRootIndex = rootIndex;
    progress.lastStudyDate = new Date().toISOString();
    this._saveProgress(progress);
    return progress;
  },

  isMastered(rootId) {
    const progress = this.getProgress();
    return progress.masteredRoots.includes(rootId);
  },

  resetProgress() {
    try {
      localStorage.removeItem('oxidation_progress');
      return true;
    } catch (error) {
      console.error('Failed to reset progress:', error);
      return false;
    }
  }
};

function showFeedback(message, isSuccess) {
  const toast = document.createElement('div');
  toast.className = 'feedback-toast ' + (isSuccess ? 'success' : 'error');
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3000);
}
